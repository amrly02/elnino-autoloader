// Payload Manager handoff after a successful jailbreak. This deliberately uses
// the browser-compatible HTTP endpoint on the patched elfldr instead of native
// socket syscalls, so the automatic handoff does not perform another native
// bootstrap or disturb the completed jailbreak. Both chains load the same
// Payload Manager (ng v0.7.8), cached once under the stable mirror; it is the
// same AppCache origin, so the absolute path resolves offline.
const PLDMGR_ELF = '/elnino/payloads/pldmgr-ng_v0.7.8.elf';
const ELFLDR_RETRIES = 50;
const ELFLDR_RETRY_MS = 200;
const ELFLDR_START_DELAY_MS = 500;

function sleep_ms(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function post_jailbreak_handoff() {
  logger.info('Waiting for elfldr, then loading the cached Payload Manager...');
  await sleep_ms(ELFLDR_START_DELAY_MS);

  const response = await fetch(PLDMGR_ELF);
  if (!response.ok) throw new Error('Could not load cached ' + PLDMGR_ELF + '.');
  const bytes = new Uint8Array(await response.arrayBuffer());
  if (bytes.length < 4 || bytes[0] !== 0x7f || bytes[1] !== 0x45 || bytes[2] !== 0x4c || bytes[3] !== 0x46)
    throw new Error(PLDMGR_ELF + ' is not an ELF binary.');

  for (let attempt = 0; attempt < ELFLDR_RETRIES; attempt++) {
    try {
      const handoff = await fetch('http://127.0.0.1:9021/__wkal_handoff', {
        method: 'POST',
        mode: 'cors',
        cache: 'no-store',
        headers: { 'Content-Type': 'text/plain' },
        body: bytes,
      });
      if (!handoff.ok) throw new Error('elfldr returned HTTP ' + handoff.status);
      logger.info('Payload Manager sent to elfldr (' + bytes.length + ' bytes).');
      return;
    } catch (error) {
      if (attempt + 1 >= ELFLDR_RETRIES) {
        throw new Error('elfldr handoff failed: ' + (error && error.message ? error.message : error));
      }
      await sleep_ms(ELFLDR_RETRY_MS);
    }
  }
}
