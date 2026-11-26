import { createClient } from '@supabase/supabase-js';
import { PrismaClient } from '@prisma/client';
import * as dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

const prisma = new PrismaClient();

async function migrate() {
  console.log('🚀 Starting Data Migration from Supabase to Neon...');

  // 1. Migrate Outreach Templates
  console.log('📋 Migrating Outreach Templates...');
  const { data: templates, error: tError } = await supabase.from('outreach_templates').select('*');
  if (tError) {
    console.error('❌ Error fetching templates:', tError);
  } else if (templates) {
    for (const t of templates) {
      await prisma.outreach_templates.upsert({
        where: { id: t.id },
        update: t,
        create: t
      });
    }
    console.log(`✅ Migrated ${templates.length} templates.`);
  }

  // 2. Migrate Contact Activities
  console.log('📝 Migrating Contact Activities...');
  const { data: activities, error: aError } = await supabase.from('contact_activities').select('*');
  if (aError) {
    console.error('❌ Error fetching activities:', aError);
  } else if (activities) {
    for (const a of activities) {
      // Ensure the contact exists in Neon before inserting activity
      const contactExists = await prisma.contacts.findUnique({ where: { id: a.contact_id } });
      if (!contactExists) {
        console.warn(`⚠️ Skipping activity ${a.id} because contact ${a.contact_id} is missing in Neon.`);
        continue;
      }

      await prisma.contact_activities.upsert({
        where: { id: a.id },
        update: a,
        create: a
      });
    }
    console.log(`✅ Migrated ${activities.length} activities.`);
  }

  console.log('✨ Data Migration Complete!');
}

migrate()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
