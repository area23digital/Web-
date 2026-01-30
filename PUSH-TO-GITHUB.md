# Subir a GitHub

Abre **Terminal** (macOS) y pega estos comandos:

```bash
cd /Users/estefania/Downloads/area-23-digital---growth-systems-agency

git init
git add -A
git commit -m "Initial commit: Area 23 Digital Growth Systems Agency site"

git remote add origin https://github.com/area23digital/Web-.git
git branch -M main
git push -u origin main
```

Si ya hiciste un push antes y solo quieres subir los cambios nuevos:

```bash
cd /Users/estefania/Downloads/area-23-digital---growth-systems-agency
git add -A
git commit -m "Improvements: Methodology section, BackgroundEffects fix, README"
git push origin main
```

**Autenticación:** usa tu usuario de GitHub y un [Personal Access Token](https://github.com/settings/tokens) (no la contraseña).
