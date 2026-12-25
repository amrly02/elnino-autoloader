<p align="center">
 <img src="./assets/icon0.png" width="128" />
</p>
<h1 align="center">ElNino Autoloader</h1>
&nbsp;
<h1 align="center">
  <b>WARNING: WRONG PAYLOAD MANAGER!!! this installer secretly installs Payload Manager NG by corgan2222, a third-party
  fork with its own catalog and self-update. It is NOT PLK's original, as the docs below claim.</b>
  </h1>

<p align="center">Automatically loads the ElNino jailbreak chain and your elf payloads.<br>Caches and launches <a href="https://github.com/BreadJS/elnino">ElNino</a> offline, on PS5 firmware <b>14.00&ndash;14.42</b>.</p>
<p align="center"><i>Forked from <a href="https://github.com/itsPLK/ps5-webkit-autoloader">itsPLK/ps5-webkit-autoloader</a>, which also supports the older Wobkot exploit chain on firmware 3.00&ndash;13.60. This fork dropped that entirely to focus on ElNino only.</i></p>

<p align="center">
    <b>Other Autoloaders:</b><br>
    <a href="https://github.com/itsPLK/ps5-y2jb-autoloader">Y2JB</a> |
    <a href="https://github.com/itsPLK/ps5-bdjb-autoloader">BD-JB</a> |
    <a href="https://github.com/itsPLK/ps5-lua-autoloader">Lua</a>
</p>

## Why ElNino Autoloader?

WebKit exploits are usually loaded by pointing your PS5's DNS at some server hosted by someone on the internet. That means you're putting your trust in whoever runs that server, and if it goes down, changes, or disappears, your setup breaks.

This autoloader does it differently:

- **Fully offline after a one-time install.** The [ElNino](https://github.com/BreadJS/elnino) site is mirrored into the cache, so after the install everything is served straight from your PS5 and does not depend on GitHub Pages being reachable.
- **One-time setup, then a homescreen shortcut.** Once it's installed, you don't need the internet for ElNino itself, just launch "ElNino Autoloader" from the homescreen and you're done.
- **Payloads loaded the way you already know.** After the exploit chain runs, your payloads are sent just like in [Y2JB](https://github.com/itsPLK/ps5-y2jb-autoloader) / [BD-JB](https://github.com/itsPLK/ps5-bdjb-autoloader) / [Lua](https://github.com/itsPLK/ps5-lua-autoloader) autoloaders, via **Payload Manager**, or a custom `autoload.txt`.


## Setup Instructions

This project only caches and launches ElNino; it does not include its own jailbreak chain. You need `elfldr` running at least once before you can load the installer ELF.

1. Jailbreak once with [ElNino](https://github.com/BreadJS/elnino) the normal way (point your PS5's DNS at `45.56.67.85` and open the browser), until Payload Manager or `elfldr` is reachable.
2. Download `elnino-autoloader-installer_vX.Y.Z.elf` from this fork's [Releases](https://github.com/amrly02/elnino-autoloader/releases) page.
3. Send it to your PS5 with `elfldr`, or launch it from Payload Manager.
4. The installer opens the browser to cache ElNino and Payload Manager offline, creates the **ElNino Autoloader** app on the homescreen, and exits.
5. **Reboot once**, then launch **ElNino Autoloader** from the homescreen. From then on it starts the jailbreak offline, with no DNS trick needed.

## How to Use

There are two ways to configure payloads:

### 🟢 Option 1: Payload Manager

If no `autoload.txt` config is found, open **[Payload Manager](https://github.com/itsPLK/ps5-payload-manager)** manually from the landing page or load it through your normal ELF loader.

The homescreen shortcut opens a landing page with a button that starts the
cached ElNino chain. On success, the success banner counts down 3-2-1 before
automatically handing off to Payload Manager. If the chain fails instead, a
"Back to start" button on the error banner takes you back to the landing page
to retry (after restarting the PS5, if the failure happened mid-chain).

> **Note:** Payload Manager also has its own built-in autoload feature, which lets you configure payloads to load automatically on startup, all managed through its web UI. This is separate from the `autoload.txt` mechanism described below.

---

### ⚙️ Option 2: Manual Config (`autoload.txt`)

For a fixed, automated payload chain, you can configure payloads manually:

- Create a directory named `ps5_autoloader`.
- Inside this directory, place your `.elf` / `.bin` files, and an `autoload.txt` file.
  - In `autoload.txt`, list the files you want to load, one filename per line.
  - Filenames are case-sensitive: ensure each name exactly matches the file.
  - You can add lines like `!1000` to make the loader wait 1000 ms before sending the next payload.
- Put the `ps5_autoloader` directory in one of these locations (priority order - highest first):
  - Root of a USB drive
  - Internal drive: `/data/ps5_autoloader`

> **Note:** When an `autoload.txt` config is found, Payload Manager is **not** launched automatically. If you also want Payload Manager available, place `pldmgr.elf` in your `ps5_autoloader` directory and add it to `autoload.txt`.

## Additional Info

<Details>
<Summary><i>How to update the autoloader?</i></Summary>

The autoloader content is cached on the console, so updating is exactly the same as the initial install. Simply follow the **[Setup Instructions](#setup-instructions)** using the new release files. 

The latest installer payload will re-create the homescreen app and refresh the cached page for you. Your payloads and `autoload.txt` on USB / internal storage are never touched.
</Details>

<Details>
<Summary><i>How to use a custom ELF Loader?</i></Summary>

The autoloader uses a custom version of **elfldr** that only accepts connections from the PS5 itself (localhost). This improves security by preventing unauthorized devices on your network from sending payloads to your console.

If you want to use a "normal" ELF Loader that allows sending payloads from any device, you can simply load it through **Payload Manager**.

Alternatively, if you are using a manual config file (`autoload.txt`):
1. Place your custom ELF Loader (e.g. `elfldr.elf`) in the `ps5_autoloader` directory.
2. Add `elfldr.elf` to your `autoload.txt`.
3. **Note**: If you are loading other payloads right after `elfldr.elf` in your `autoload.txt`, add a sleep command immediately after it (like `!4000` to sleep for 4 seconds) to give the new ELF Loader time to start up and listen before subsequent payloads are sent.

Example `autoload.txt`:
```text
# Load custom ELF Loader
elfldr.elf
# Give it 4 seconds to start up (only needed if sending more payloads)
!4000
# Send other payloads
etaHEN.elf
```
</Details>

---

## For developers

If you want to create or test your own WebKit payloads, check out [ps5-webkit-remote-loader](https://github.com/itsPLK/ps5-webkit-remote-loader), which this project is based on for its shared native installer code (AppCache staging, homescreen shortcut, logging).

Build the release artifact with `./build_release.sh` (Docker required). [ElNino](https://github.com/BreadJS/elnino)
is vendored under `third_party/elnino` and mirrored into AppCache as-is; this
project does not maintain its own kernel exploit.
Run `make test` for the local checks and `make dev` for a local preview.

`assets/icon0.png` and `assets/icon.ico` are committed, not generated at build
time (the Docker SDK image has no Pillow). After changing
`assets/elnino-shortcut-logo.webp`, run `make regen-icons` locally and commit
the result.

See [ARCHITECTURE.md](ARCHITECTURE.md).

## Credits

* **[BreadJS](https://github.com/BreadJS)** & **Ascend**: [ElNino](https://github.com/BreadJS/elnino), the jailbreak chain this project caches and launches
* **[john-tornblom](https://github.com/john-tornblom)**: [ps5-payload-sdk](https://github.com/ps5-payload-dev/sdk/) and [elfldr](https://github.com/ps5-payload-dev/elfldr)
* See [ps5-webkit-remote-loader](https://github.com/itsPLK/ps5-webkit-remote-loader) for runtime and toolchain credits.
* Everyone else contributing to the PS5 homebrew scene.


## Disclaimer

This tool is provided as-is for research and development purposes only. Use at your own risk. The developers are not responsible for any damage, data loss, or consequences resulting from the use of this software.

## License

This project is licensed under the GPL-3.0 License.

## Donate
- [donate to PLK](DONATE.md), whose [ps5-webkit-remote-loader](https://github.com/itsPLK/ps5-webkit-remote-loader) this fork's native installer code is still built on.
