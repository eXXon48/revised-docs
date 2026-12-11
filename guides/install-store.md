# Install the Store

One USB stick, once. After that you install and update everything from the car's own screen.

::: warning The Store needs internet
The car gets apps, updates and your account over the internet. Without a connection the Store cannot link the car or install anything. The car goes online through your phone's Wi-Fi hotspot, see [step 3](#online).
:::

::: info The download opens with the first public release
Until then the links below do not work yet.
:::

## You need

- Mazda Connect (CMU150) on firmware **74.00.324A**. Not there yet? [[update-firmware|Update to 74.00.324A]] first.
- A [[usb-stick|USB stick]] formatted FAT32, empty.
- A computer with internet access: Windows, macOS or Linux.
- The car on, so the battery does not run down while it installs.
- A phone that can share its mobile data as a **Wi-Fi hotspot**.

## 1. Make the install stick

Plug the formatted stick into the computer and run one line. It downloads the latest install stick, checks it, lists your USB drives, asks which one to use and asks once more before it writes.

**Windows**: open **PowerShell** (press the **Windows key**, type `PowerShell`, press **Enter**) and paste:

```powershell
irm https://github.com/eXXon48/usb-stick/releases/latest/download/write-stick.ps1 | iex
```

**macOS or Linux**: open **Terminal** and paste:

```sh
curl -fsSL https://github.com/eXXon48/usb-stick/releases/latest/download/write-stick.sh | sh
```

1. Type the number of your stick and press **Enter**. Only FAT32 USB drives are listed; if yours is missing, [[usb-stick|format it]] and run the line again.
2. Type `y` and press **Enter** to write.
3. When it says **Done**, [[usb-stick#copy-the-files-and-eject|eject the stick]].

::: details Without the command line
Download `revised-stick.zip` from the [latest release](https://github.com/eXXon48/usb-stick/releases/latest) and unzip it onto the stick, so its files sit at the top level and not in a folder. Then eject the stick.
:::

## 2. Install from the stick

1. Turn the car on and wait until the screen has started.
2. Plug the stick into the car's USB port. After a few seconds the screen asks: *Install Revised Store with recovery, clock and certificates?*
3. Choose **INSTALL**. CANCEL leaves the car unchanged.
4. Wait. Do not pull the stick out or turn the car off while it installs. It installs the safety net, the clock, the certificates and the Store.
5. The screen restarts by itself when it is done. Then take the stick out.

If the screen shows *Install failed*, the car does not restart and nothing more is changed. Keep the stick: `update.log` on it says what went wrong. Running the stick again is safe.

## 3. Connect the car to the internet {#online}

This is required. The Store works only while the car is online.

1. On the phone: turn on the **Wi-Fi hotspot** (Android: Settings → Hotspot and tethering; iPhone: Settings → Personal Hotspot, and turn on "Allow Others to Join"). Note the hotspot name and password.
2. On the car: **Settings → Devices → Wi-Fi**. Turn Wi-Fi on.
3. Pick your phone's hotspot in the list and enter its password.
4. Wait until the car shows it is connected.

The car remembers the hotspot. Next time, turn on the hotspot on the phone and the car joins it by itself.

The Store uses your phone's mobile data.

## 4. Link your car

See [[link-car|Link your car]].

## Going back

- Remove an app in the Store: the car goes back to how it was before.
- If the car fails to start 3 times in a row, it rolls itself back. No stick needed.

## How it works

Where the Store and its apps live on the unit: [[Partitions and Storage]].
