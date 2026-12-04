FROM nginxinc/nginx-unprivileged:1.25-alpine AS page
COPY --chown=nginx:nginx index.html /tmp/index.html

FROM nginxinc/nginx-unprivileged:1.25-alpine
COPY --from=page --chown=nginx:nginx /tmp/index.html /usr/share/nginx/html/index.html
USER nginx
EXPOSE 8080
