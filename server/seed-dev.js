/**
 * Local development / testing user seeder.
 * Populates 3 colleague test accounts in server/data/users.json (never runs in production).
 */

const config = require('./config');
const store = require('./store');

const DEV_TEST_USERS = [
  {
    userId: 'hv@jhj',
    fullName: 'Hemavarshini Y',
    password: 'Hema@2026',
    question: 'What is your hub code?',
    answer: 'south-hub',
    role: 'Creator / Super Admin',
    isCreator: true
  },
  {
    userId: 'jeyashree@jhj',
    fullName: 'Jeyashree Narayanan A',
    password: 'Jeya@2026',
    question: 'What is your hub code?',
    answer: 'south-hub',
    role: 'Co-Supervisor',
    isCreator: false
  },
  {
    userId: 'jayanth@jhj',
    fullName: 'Jayanth S',
    password: 'Jayanth@2026',
    question: 'What is your hub code?',
    answer: 'south-hub',
    role: 'Co-Supervisor',
    isCreator: false
  }
];

async function seedDevUsers() {
  if (config.isProd) {
    return { seeded: [], skipped: [] };
  }

  const seeded = [];
  const skipped = [];

  for (const account of DEV_TEST_USERS) {
    if (store.findByUserId(account.userId)) {
      skipped.push(account.userId);
      continue;
    }
    await store.createUser(account);
    seeded.push(account.userId);
  }

  if (seeded.length > 0) {
    console.log(`[dev-seed] Created local test accounts: ${seeded.join(', ')}`);
  }

  return { seeded, skipped };
}

if (require.main === module) {
  if (config.isProd) {
    console.error('[dev-seed] Refusing to seed test accounts when NODE_ENV=production.');
    process.exit(1);
  }

  Promise.resolve()
    .then(() => store.seedAdminIfNeeded())
    .then(() => seedDevUsers())
    .then(({ seeded, skipped }) => {
      console.log(
        `[dev-seed] Done. Seeded: ${seeded.length ? seeded.join(', ') : 'none'}; ` +
          `already present: ${skipped.length ? skipped.join(', ') : 'none'}.`
      );
      process.exit(0);
    })
    .catch((err) => {
      console.error('[dev-seed] Failed:', err.message);
      process.exit(1);
    });
}

module.exports = {
  DEV_TEST_USERS,
  seedDevUsers
};
