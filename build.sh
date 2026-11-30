npx esbuild src/main.js --bundle --minify --format=iife --outfile=dist.js 2>&1 | grep -i error; python3 - <<'PY'
t=open('template.html').read().replace('/*IMGS*/',open('imgs.js').read() if __import__('os').path.exists('imgs.js') else ''); b=open('dist.js').read().replace('</script>','<\\/script>')
open('index.html','w').write(t.replace('/*BUNDLE*/',b,1))
PY
