import { NextResponse } from 'next/server';
import { getCurrentUser } from '../../../../lib/auth/session';
import { authorize } from '../../../../lib/auth/authorize';
import { spinOffVercelDealApp } from '../../../../lib/vercel/deployer';

export async function POST(req: Request) {
  try {
    const currentUser = await getCurrentUser();
    const auth = authorize({
      user: currentUser,
      action: 'MANAGE_PERMISSIONS',
    });

    if (!auth.authorized) {
      return NextResponse.json({ error: 'Privileged deal launchpad access required' }, { status: 403 });
    }

    const body = await req.json();
    if (!body.dealName || !body.dealCodename) {
      return NextResponse.json({ error: 'Deal name and unique codename are required' }, { status: 400 });
    }

    const result = await spinOffVercelDealApp({
      dealName: body.dealName,
      dealCodename: body.dealCodename,
      headlineTevCents: body.headlineTevCents || 1000000000,
      cashAtCloseCents: body.cashAtCloseCents,
      sellerRolloverBps: body.sellerRolloverBps,
      targets: body.targets || [
        {
          name: `${body.dealName} Target 1`,
          exclusivityEndDate: new Date(Date.now() + 45 * 86400000).toISOString(),
          closingDeadline: new Date(Date.now() + 75 * 86400000).toISOString(),
          realEstateAppraisalCents: 250000000,
        }
      ],
      participants: body.participants || [
        {
          fullName: 'Lead Deal Partner',
          email: 'partner@bcp-equity.com',
          organization: 'Sponsor Syndicate',
          role: 'admin',
          teamName: 'Black Cliffs Partners',
        }
      ],
      documents: body.documents || [
        { title: `${body.dealName} CIM & Confidential Overview.pdf`, indexNumber: '1.1.1', folderId: 'fn-1-1', categoryName: 'Financial Models' },
        { title: `${body.dealName} Pro Forma LBO Model.xlsx`, indexNumber: '1.1.2', folderId: 'fn-1-1', categoryName: 'Financial Models' },
        { title: `Executed Exclusivity Letter of Intent.pdf`, indexNumber: '2.1.1', folderId: 'fn-2-1', categoryName: 'LOIs & Extensions' },
      ],
    });

    return NextResponse.json(result);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
