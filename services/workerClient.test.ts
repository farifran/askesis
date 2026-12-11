/**
 * @license
 * SPDX-License-Identifier: MIT
 */

/**
 * @file services/workerClient.test.ts
 * @description Testes mínimos da Fatia 1 (Aegis): fronteira do worker sem `any`.
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { runWorkerTask } from './workerClient';

type WorkerMessage = {
    id: string;
    type: string;
    payload: unknown;
};

class MockWorker {
    onmessage: ((e: MessageEvent) => void) | null = null;
    onerror: ((e: Event) => void) | null = null;

    postMessage(msg: WorkerMessage) {
        const { id, payload } = msg;
        if (payload === 'fail') {
            this.onmessage?.({ data: { id, status: 'error', error: 'boom' } } as unknown as MessageEvent);
            return;
        }
        this.onmessage?.({ data: { id, status: 'success', result: payload } } as unknown as MessageEvent);
    }

    terminate() {}
}

beforeEach(() => {
    vi.stubGlobal('Worker', MockWorker);
});

describe('workerClient — Fatia 1 (Aegis)', () => {
    it('AC-1: nenhum `any` explícito nos arquivos da fatia', () => {
        const files = ['contracts/worker.ts', 'services/workerClient.ts', 'services/sync.worker.ts'];
        const explicitAny = /(^|[^A-Za-z0-9_$]):\s*any\b|\bas\s+any\b|<\s*any\s*>|\bany\[\]/;
        for (const file of files) {
            const source = readFileSync(file, 'utf8');
            expect(source, file).not.toMatch(explicitAny);
        }
    });

    it('AC-2: runWorkerTask resolve com o valor no sucesso (unknown + narrowing)', async () => {
        const result = await runWorkerTask<string>('encrypt-json', 'payload-ok', { timeoutMs: 5000 });
        expect(result).toBe('payload-ok');
    });

    it('AC-2: runWorkerTask rejeita com Error quando o worker responde erro', async () => {
        await expect(runWorkerTask<string>('encrypt-json', 'fail', { timeoutMs: 5000 })).rejects.toThrow('boom');
    });
});
