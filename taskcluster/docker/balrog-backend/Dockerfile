FROM ghcr.io/astral-sh/uv:python3.13-trixie-slim@sha256:00e2b362982a5ce19eb3a51453ed76af92ccaaedccc0236fae83b27d994ae0f3 AS builder

WORKDIR /app

# Keep the venv outside /app so that bind-mounting the source tree over /app
# (as docker-compose.yml does) doesn't hide it.
ENV UV_PROJECT_ENVIRONMENT=/venv

# default-libmysqlclient-dev is required to use SQLAlchemy with MySQL
# gcc is needed to compile some python packages
# uwsgi needs libpcre for routing support to be enabled
RUN apt-get -q update \
    && apt-get -q --yes install g++ default-libmysqlclient-dev gcc pkg-config libpcre2-dev

# Use a variable so we can share the Dockerfile with docker compose
ARG SRC=topsrcdir

# %include pyproject.toml
# %include uv.lock
# %include README.rst
COPY ${SRC}/pyproject.toml ${SRC}/uv.lock ${SRC}/README.rst /app/
# %include src
COPY ${SRC}/src/ /app/src/

RUN uv sync --no-dev --frozen

FROM python:3.13-slim-trixie@sha256:168d3a5d10f2152f8e8d77b6843ac82c22a846cfefeef7afdf9aa630404e82a7
ENV LC_ALL C.UTF-8
LABEL maintainer="releng@mozilla.com"

# netcat is needed for health checks
# libpcre is needed by uwsgi (see above)
# mariadb-client is needed to import sample data
# curl is needed to pull sample data
# xz-utils is needed to unpack sample data
RUN apt-get -q update \
    && apt-get -q --yes install netcat-traditional libpcre2-8-0 mariadb-client curl xz-utils \
    && apt-get clean

WORKDIR /app

COPY --from=builder /venv /venv
# %include src
COPY ${SRC}/src/ /app/src/
# %include scripts
COPY ${SRC}/scripts/ /app/scripts/
# %include uwsgi
COPY ${SRC}/uwsgi/ /app/uwsgi/
# %include version.json
COPY ${SRC}/version.json /app/

ENV PATH="/venv/bin:${PATH}"

# Using /bin/bash as the entrypoint works around some volume mount issues on Windows
# where volume-mounted files do not have execute bits set.
# https://github.com/docker/compose/issues/2301#issuecomment-154450785 has additional background.
ENTRYPOINT ["/bin/bash", "/app/scripts/run.sh"]
CMD ["public"]
