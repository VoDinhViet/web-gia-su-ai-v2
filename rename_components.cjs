const fs = require('fs');
const path = require('path');

const mapping = {
  "app-header": "AppHeader",
  "app-sidebar": "AppSidebar",
  "default-catch-boundary": "DefaultCatchBoundary",
  "not-found": "NotFound",
  "page-header": "PageHeader",
  "user-nav": "UserNav",
  "footer": "Footer",
  "header": "Header",
  "theme-toggle": "ThemeToggle",
  "user-filters": "UserFilters",
  "user-stats-cards": "UserStatsCards",
  "user-table-columns": "UserTableColumns",
  "user-table": "UserTable",
  "users-page-skeleton": "UsersPageSkeleton",
  "users-page": "UsersPage"
};

const dirs = [
  'src/components/',
  'src/components/layout/',
  'src/components/features/users/'
];

console.log("Renaming files...");
// Rename files
dirs.forEach(dir => {
  if (!fs.existsSync(dir)) return;
  const files = fs.readdirSync(dir);
  files.forEach(file => {
    const ext = path.extname(file);
    const basename = path.basename(file, ext);
    if (mapping[basename]) {
      const oldPath = path.join(dir, file);
      const newPath = path.join(dir, `${mapping[basename]}${ext}`);
      fs.renameSync(oldPath, newPath);
      console.log(`Renamed: ${oldPath} -> ${newPath}`);
    }
  });
});

console.log("Updating imports...");
// Update imports
function walk(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? 
      walk(dirPath, callback) : callback(path.join(dir, f));
  });
}

walk('src', (filepath) => {
  if (filepath.endsWith('.ts') || filepath.endsWith('.tsx')) {
    let content = fs.readFileSync(filepath, 'utf8');
    let changed = false;
    for (const [key, value] of Object.entries(mapping)) {
      const regex = new RegExp(`(['"])([\\.\\/#A-Za-z0-9_-]*?\\/)${key}(['"])`, 'g');
      if (regex.test(content)) {
         content = content.replace(regex, `$1$2${value}$3`);
         changed = true;
      }
    }
    if (changed) {
      fs.writeFileSync(filepath, content, 'utf8');
      console.log(`Updated imports in ${filepath}`);
    }
  }
});
