#!/usr/bin/env node

const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const projectName = process.argv[2];

if (!projectName) {
  console.error('Error: No project name provided.');
  console.log('Usage: npx create-nextjs-boilerplate <your-new-project-name>');
  process.exit(1);
}

const currentPath = process.cwd();
const projectPath = path.join(currentPath, projectName);
const repoUrl = 'https://github.com/tedckh/nextjs-boilerplate.git';

console.log(`Cloning the monorepo boilerplate into '${projectName}'...`);
try {
  execSync(`git clone --depth 1 ${repoUrl} ${projectPath}`, { stdio: 'inherit' });
} catch (error) {
  console.error('Failed to clone the repository.');
  process.exit(1);
}

process.chdir(projectPath);

const rootPkgName = `${projectName}-monorepo`;
const webPkgName = `@${projectName}/web`;

console.log(`Updating package names to '${rootPkgName}' and '${webPkgName}'...`);

// Update root package.json
const rootPackageJsonPath = path.join(projectPath, 'package.json');
const rootPackageJson = require(rootPackageJsonPath);
rootPackageJson.name = rootPkgName;
fs.writeFileSync(rootPackageJsonPath, JSON.stringify(rootPackageJson, null, 2));

// Update web app package.json
const webPackageJsonPath = path.join(projectPath, 'apps', 'web', 'package.json');
const webPackageJson = require(webPackageJsonPath);
webPackageJson.name = webPkgName;
fs.writeFileSync(webPackageJsonPath, JSON.stringify(webPackageJson, null, 2));

console.log('Updating Dockerfile and docker-compose.yml...');

// Update Dockerfile
const dockerfilePath = path.join(projectPath, 'apps', 'web', 'Dockerfile');
let dockerfileContent = fs.readFileSync(dockerfilePath, 'utf8');
dockerfileContent = dockerfileContent.replace(/@tedckh\/web/g, webPkgName);
fs.writeFileSync(dockerfilePath, dockerfileContent);

// Update docker-compose.yml
const composePath = path.join(projectPath, 'docker-compose.yml');
let composeContent = fs.readFileSync(composePath, 'utf8');
composeContent = composeContent.replace(/@tedckh\/web/g, webPkgName);
fs.writeFileSync(composePath, composeContent);

console.log('Installing dependencies...');
execSync('npm install', { stdio: 'inherit' });

console.log('Initializing a new git repository...');
execSync('rm -rf .git', { stdio: 'inherit' });
execSync('git init', { stdio: 'inherit' });
execSync('git add .', { stdio: 'inherit' });
execSync('git commit -m "Initial commit"', { stdio: 'inherit' });

console.log('\nSuccess! Your new project is ready.');
console.log(`\nNext steps:\n  cd ${projectName}\n  docker-compose up`);
