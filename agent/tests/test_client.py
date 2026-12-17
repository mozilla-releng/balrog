from unittest import mock

import aiohttp
import pytest
import pytest_asyncio
from aiohttp import web
from aiohttp.test_utils import TestServer

from balrogagent import client


@pytest_asyncio.fixture
async def server(monkeypatch):
    monkeypatch.setattr(client, "_get_auth0_token", mock.AsyncMock(return_value="faketoken"))
    requests = []
    responses = {}

    async def handler(request):
        requests.append({"method": request.method, "path": request.path, "headers": request.headers, "body": await request.json()})
        status, body = responses[(request.method, request.path)]
        return web.json_response(body, status=status)

    app = web.Application()
    app.router.add_route("*", "/{tail:.*}", handler)
    async with TestServer(app) as srv:
        srv.requests = requests
        srv.responses = responses
        yield srv


@pytest.mark.asyncio
async def test_get(server):
    body = {
        "count": 2,
        "scheduled_changes": [
            {"sc_id": 1, "when": 123456789},
            {"sc_id": 2, "telemetry_product": "Firefox", "telemetry_channel": "release", "telemetry_uptake": 3000},
        ],
    }
    server.responses[("GET", "/api/scheduled_changes")] = (200, body)

    resp = await client.request(str(server.make_url("/")), "/api/scheduled_changes", auth0_secrets={})

    assert resp == body
    [req] = server.requests
    assert req["body"] == {}
    assert req["headers"]["Authorization"] == "Bearer faketoken"


@pytest.mark.asyncio
async def test_post(server):
    server.responses[("POST", "/api/scheduled_changes/1")] = (200, {"new_data_version": 2})

    resp = await client.request(str(server.make_url("/")), "/api/scheduled_changes/1", auth0_secrets={}, method="POST", data={"when": 987654321})

    assert resp == {"new_data_version": 2}
    [req] = server.requests
    assert req["body"] == {"when": 987654321}
    assert req["headers"]["Content-Type"] == "application/json"


@pytest.mark.asyncio
async def test_error_raises(server, caplog):
    server.responses[("POST", "/api/scheduled_changes/1")] = (400, {"exception": "bad data_version"})

    with pytest.raises(aiohttp.ClientResponseError) as exc:
        await client.request(str(server.make_url("/")), "/api/scheduled_changes/1", auth0_secrets={}, method="POST")

    assert exc.value.status == 400
    assert "bad data_version" in caplog.text
