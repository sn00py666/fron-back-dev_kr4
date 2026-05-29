const assert = require("assert");

const TARGET_URL = process.env.LB_URL || "http://localhost";
const REQUESTS = Number(process.env.LB_REQUESTS || 20);
const EXPECTED_PORTS = new Set([3000, 3001]);

async function fetchJson(url) {
    const response = await fetch(url);
    assert.strictEqual(response.ok, true, `HTTP ${response.status}`);
    return response.json();
}

async function run() {
    const counts = new Map();

    console.log("Тест 1: сервис отвечает");
    const first = await fetchJson(TARGET_URL);
    assert.strictEqual(typeof first.port, "number", "В ответе нет поля port");
    console.log("ОК");

    console.log("Тест 2: все ответы корректны");
    for (let i = 0; i < REQUESTS; i += 1) {
        const data = await fetchJson(TARGET_URL);
        assert.strictEqual(typeof data.port, "number", "В ответе нет поля port");
        assert.strictEqual(
            EXPECTED_PORTS.has(data.port),
            true,
            `Неожиданный порт: ${data.port}`
        );
        counts.set(data.port, (counts.get(data.port) || 0) + 1);
    }
    console.log("ОК");

    console.log("Тест 3: запросы идут на оба сервера");
    assert.strictEqual(counts.size >= 2, true, "Запросы пришли только на один сервер");
    console.log("ОК");

    console.log(`Итог: ${REQUESTS} запросов, 3000=${counts.get(3000) || 0}, 3001=${counts.get(3001) || 0}`);
}

run().catch((error) => {
    console.error("Провал:", error.message);
    process.exit(1);
});
