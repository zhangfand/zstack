FROM node:24-bookworm-slim
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates git
RUN --mount=type=secret,id=ca if [ -f /run/secrets/ca ]; then export NODE_EXTRA_CA_CERTS=/run/secrets/ca; fi; \
    npm install --fetch-retries=1 -g @openai/codex@0.179.0 && codex exec --help | grep -q -- --cloud
COPY --chmod=0444 runner.mjs /runner.mjs
USER node
WORKDIR /home/node
CMD ["sleep","infinity"]
