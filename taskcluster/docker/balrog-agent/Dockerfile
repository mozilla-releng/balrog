FROM ghcr.io/astral-sh/uv:python3.13-trixie-slim@sha256:00e2b362982a5ce19eb3a51453ed76af92ccaaedccc0236fae83b27d994ae0f3 AS builder

WORKDIR /app

# Keep the venv outside /app so that bind-mounting source over /app doesn't hide it.
ENV UV_PROJECT_ENVIRONMENT=/venv

# Use an arg so we can share the Dockerfile with docker compose
ARG SRC=topsrcdir

# %include pyproject.toml
# %include uv.lock
# %include README.rst
COPY ${SRC}/pyproject.toml ${SRC}/uv.lock ${SRC}/README.rst /app/

# %include agent
COPY ${SRC}/agent /app/agent

RUN uv sync --package=balrogagent --frozen --no-dev

FROM python:3.13-slim-trixie@sha256:168d3a5d10f2152f8e8d77b6843ac82c22a846cfefeef7afdf9aa630404e82a7
WORKDIR /app
ENV LC_ALL C.UTF-8
LABEL maintainer="releng@mozilla.com"

COPY --from=builder /venv /venv

# %include agent/scripts
# %include agent/src
# %include agent/run.sh
COPY ${SRC}/agent/scripts/ /app/scripts/
COPY ${SRC}/agent/src /app/agent/src
COPY ${SRC}/agent/run.sh /app

# Using /bin/bash as the entrypoint works around some volume mount issues on Windows
# where volume-mounted files do not have execute bits set.
# https://github.com/docker/compose/issues/2301#issuecomment-154450785 has additional background.
ENTRYPOINT ["/bin/bash", "/app/run.sh"]
CMD ["agent"]
