# ElNino — eymenhuda's Fork

A PS5 WebKit jailbreak chain for firmware **14.00, 14.10, 14.20, 14.22, 14.23, 14.40 and 14.42**, originally by **BreadJS**, **Ascend** & **GK1899**.

Open the page in the PS5 browser and the chain runs automatically — all output shows live in the on-screen **Logs** panel. It runs on any plain static/HTTPS host (network telemetry is off by default); just make sure `elfldr.elf` is served at the site root.

This fork focuses on **speed/timing instrumentation**, a **clean monochrome UI**, and **offline autoloader integration** while leaving the exploit logic itself untouched.

## How to use

### Option A — this fork's web page

1. On your PS5, go to **Settings → Network → Set Up Internet Connection**, edit your connection, and set the **Primary DNS** to **`45.56.67.85`**. Leave the **Secondary DNS** empty.
2. Open the **User's Guide** from Settings — with the DNS set, this opens the browser.
3. Go to **`https://eymenhuda.github.io/elnino/`** (or your own copy of this fork). The chain starts on its own — watch the Logs panel.
4. After the jailbreak completes, the page hands elfldr (`127.0.0.1:9021`) the Payload Manager ELF from this fork (`eymenhuda/elnino/payloads/pldmgr_v0.6.6.elf`).

### Option B — offline homescreen app (recommended)

Use the companion project **[eymenhuda/elnino-autoloader](https://github.com/eymenhuda/elnino-autoloader)**. It installs this ElNino page as a cached homescreen app (**ElNino eymenhuda's Fork**) and, after the chain succeeds, automatically loads the unified autoloader payload (`ps5_autoloader/autoload.txt` or Payload Manager). No PC, DNS or web server is needed after the one-time install.

## Supported firmware

| Firmware | Status |
| :------: | :----- |
| 14.42    | ✅ Supported |
| 14.40    | ✅ Supported |
| 14.23    | ✅ Supported |
| 14.22    | ✅ Supported |
| 14.20    | ✅ Supported |
| 14.10    | ✅ Supported |
| 14.00    | ✅ Supported |

Each firmware requires matching `src/firmware/offsets/<version>.js` and `src/firmware/calibration/<version>.js` files. For the autoloader integration, supported firmware is **14.00 – 14.42**.

## What this fork adds

All changes are in the page/script layer; the WebKit and kernel exploit stages are unchanged.

### 1. Faster, tunable kernel waits

- `p12_setup_wait()` default sleep shortened from **100 ms → 5 ms**.
- `p12fdSpin()` busy-wait capped at **10 ms** (was 100–150 ms per call). Previously 52 calls could block the main thread for ~7.4 s; now only a few hundred ms.
- The one long GPU DMA check stays at a proven **1000 ms** wait.
- Removed ~1500 lines of unreachable code after the final `P12FD_GPU_WRITE` verdict.
- All waits can still be overridden from the URL for A/B testing:
  - `?wait=<ms>` — `p12_setup_wait()` sleep (default `5`)
  - `?spin=<ms>` — per-call busy-wait cap (default `10`)
  - `?gpuwait=<ms>` — GPU DMA completion wait (default `1000`)

### 2. Built-in phase timing report

- Lightweight `[time]` marks are recorded across the WebKit (`arw`, FontRanges) and native stages and printed in a single batch when the chain settles. No DOM/log work happens mid-run, so the heap stays untouched.
- Timing is **on by default** — no URL parameter required. Use `?timing=0` to silence it.
- Example output:

  ```
  [time] main: start: +0 ms (total 0 ms)
  [time] main: scripts loaded: +212 ms (total 212 ms)
  [time] native: kernel R/W ready: +1340 ms (total 1552 ms)
  [time] main: chain returned: +1780 ms (total 1780 ms)
  ```

### 3. Payload Manager autoload controls

- After a successful jailbreak, elfldr receives the Payload Manager ELF from the fork's own raw URL (uncompressed `raw.githubusercontent.com`, because elfldr cannot read gzipped GitHub Pages files).
- Diagnostics:
  - `?nopld=1` — skip the autoload navigation and stay on the result page
  - `?plddelay=<ms>` — change the default 3000 ms wait before navigation

### 4. Monochrome UI and fork branding

- Pure black background, no rounded corners, a single monospace font across the page and log panel.
- Colour/emoji stripped from success and restart banners (plain-text banner compatible with the monochrome theme).
- Title shows **ElNino eymenhuda's Fork** and the fork is credited on the page.

## URL options (fork additions)

| Parameter | Default | Effect |
| :-------- | :-----: | :----- |
| `?timing=0` | on | Disable the `[time]` report |
| `?wait=<ms>` | `5` | Kernel setup sleep duration |
| `?spin=<ms>` | `10` | Per-call busy-wait cap |
| `?gpuwait=<ms>` | `1000` | One-time GPU DMA wait |
| `?nopld=1` | off | Skip Payload Manager autoload after jailbreak |
| `?plddelay=<ms>` | `3000` | Delay before the pldmgr navigation (0–60000) |

All parameters are optional; defaults are tuned for normal use. If the chain fails, fully power-cycle the PS5 before trying again.

## Credits

- **BreadJS**, **Ascend** & **GK1899** — ElNino authors
- **SSN (Jaden Miller)** — gave us userland R/W
- **TFujiwara** — gave NaN subscription for GLM 5.3
- **discodrew** — for using Claude subscription
- **UnknownLabs community** — thanks for the ride and the fun calls
- **n13ldo** — small fixes for 14.00 support
- **sidharthify** — 14.40 offsets/ELF patches and local DNS/HTTPS host helper
- **itsPLK** — ps5-elfldr, ps5-unified-autoloader, ps5-webkit-autoloader
- **eymenhuda** — speed/timing tuning, monochrome UI, Payload Manager/autoloader integration

## License

GPL-3.0 (inherited from the upstream project).
