# Create Next.js Boilerplate

A simple CLI tool to generate a new project from the [@tedckh/nextjs-boilerplate](https://github.com/tedckh/nextjs-boilerplate).
   
## Usage
   
To create a new project, run the following command in your terminal:

```bash
npx @tedckh/create-nextjs-boilerplate <your-project-name>
```

## What it does
    
The script will create a new directory with your chosen project name and perform the following steps:
    
  1.  Clones the latest version of the `nextjs-boilerplate`.
  2.  Updates the `package.json`, `Dockerfile`, and `docker-compose.yml` files with your new project name.
  3.  Installs all dependencies.
  4.  Initializes a new git repository.

Once it's finished, your new project is ready to go with a complete Dockerized environment for both development and production.

## License

ISC