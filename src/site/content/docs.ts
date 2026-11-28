/*
 * docs.html: how to install the plugins, how to fix a plugin that won't load, and how to use each
 * one. Written from each repository's README, leaving out the build instructions. When a README
 * changes in a way users notice, update the section here too.
 * Section ids must match shared/docs-index.ts, which plugin pages use to link here.
 */
import { block, gh, k, list, table } from "./markup.ts";

export type DocSection = {
  id: string;
  title: string;
  /** Repository to link at the end of the section. */
  repo?: string;
  body: string;
};

export const docsIntro = "How to install the plugins, what to do when one won't load, and how to use each of them. Every section links to the plugin's README on GitHub for the details.";

export const readme = (repo: string) => `<p class="doc-more">${gh(repo, `Full README for ${repo} on GitHub`)}</p>`;

export const guideSections: DocSection[] = [
  {
    id: "install",
    title: "Installing a plugin",
    body: `
<p>A plugin is a DLL that vatSys loads when it starts. vatSys looks in two <code>Plugins</code> folders and searches their subfolders, so each plugin can keep its own folder:</p>
${table(["Folder", "Loaded for"], [
  [k`C:\Program Files (x86)\vatSys\bin\Plugins`, "Every profile"],
  [k`Documents\vatSys Files\Profiles\<profile>\Plugins`, "That profile only"],
])}
${list([
  `Download the zip from the plugin's latest release and extract it so the plugin's folder sits inside one of these, for example ${k`Plugins\VCH\VCH.dll`}.`,
  "Close vatSys before you install or replace a plugin. A running vatSys keeps its plugin DLLs locked.",
  "Put each plugin in one of the two folders, not both.",
  `Writing to ${k`Program Files`} needs administrator rights.`,
], true)}
<p>The <a href="#plugins-manager">Plugin Manager</a> does all of this for you, and also handles updates.</p>`,
  },
  {
    id: "unblock",
    title: "Plugin not loading?",
    body: `
<p>Windows may block DLL files downloaded from the Internet, and vatSys then won't load them.</p>
${list([
  "Close vatSys completely.",
  "Right-click the plugin's <code>.dll</code> and select <strong>Properties</strong>.",
  "On the <strong>General</strong> tab, enable <strong>Unblock</strong> if it is shown.",
  "Click <strong>Apply</strong>, then <strong>OK</strong>, and start vatSys again.",
], true)}
<p>Downloaded a <code>.zip</code>? Unblock the zip the same way before extracting it, and every file inside comes out unblocked.</p>
<p>Or in PowerShell:</p>
${block`Unblock-File "<path to the plugin>.dll"`}
<p>If the plugin still doesn't load:</p>
${list([
  `Check that the DLL is in ${k`bin\Plugins`} or in the active profile's ${k`Plugins`} folder.`,
  "Make sure every vatSys process has closed. Task Manager shows any that are left.",
  "Look for an old copy of the same plugin under another name. The upgrade notes for each plugin below list the old names.",
  "Update the plugin. Some plugins depend on vatSys internals and need a new release after a vatSys update.",
])}
<p>The Plugin Manager unblocks the DLLs it installs, so this only comes up when you install by hand.</p>`,
  },
];

export const pluginSections: DocSection[] = [
  {
    id: "plugins-manager",
    title: "Plugin Manager",
    repo: "plugins-manager",
    body: `
<p>A Windows app that installs, updates, disables and removes the plugins on this site.</p>
<h3>Download</h3>
<p>The ${gh("plugins-manager/releases/latest", "latest release")} comes in two formats. Each one updates itself from the same format.</p>
${list([
  `${k`vatSysPluginsManager.exe`}: a single file that runs without installing .NET (about 45 MB).`,
  `${k`vatSysPluginsManager-framework-dependent.zip`}: extract it anywhere and run ${k`vatSysPluginsManager.exe`}. It needs the <a href="https://dotnet.microsoft.com/download/dotnet/8.0" target="_blank" rel="noopener noreferrer">.NET 8 Runtime</a> (about 10 MB).`,
])}
<h3>What it does</h3>
${list([
  `Installs a plugin into the vatSys folder (${k`<vatSys>\bin\Plugins`}) or into one profile.`,
  "Finds plugins you installed by hand, by comparing their DLLs with the release files, and shows when any copy has an update.",
  "Warns when the same plugin is enabled both in the vatSys folder and in a profile.",
  `Disables a plugin by renaming its DLLs to ${k`*.dll.disabled`}, enables it again, or removes it after asking you to confirm.`,
  "<strong>Install from ZIP</strong> installs a zip of one of these plugins that you downloaded elsewhere. It first warns that the safety of those files can't be guaranteed, and it refuses other zips and source-code archives.",
  "Offers to restart as administrator when Windows denies access to a plugin folder, for example when vatSys is in Program Files.",
  "Unblocks the DLLs it installs, so you can skip the steps under <a href=\"#unblock\">Plugin not loading?</a>",
  "When a new version of the manager is out, <strong>Update now</strong> downloads it, swaps the files and restarts.",
])}`,
  },
  {
    id: "vatsys64",
    title: "vatSys64",
    repo: "vatSys64",
    body: `
<p>A Windows tool that switches vatSys to a 64-bit program. That removes the 4 GB memory limit that makes vatSys crash when many plugins are loaded. Everything it changes is backed up and can be restored with one click.</p>
<p class="doc-note">vatSys64 is an unofficial tool and changes files in your vatSys installation. Read the <a href="legal.html">legal notice</a> before you use it, in particular the part about VATSIM's rules on approved software.</p>
<h3>Switch to 64-bit</h3>
${list([
  `Download ${k`vatSys64-vX.Y.Z.zip`} from the latest release and unzip it anywhere.`,
  "Close vatSys.",
  `Run ${k`vatSys64.exe`}.`,
  `Check the <strong>vatSys folder</strong>. It is detected automatically, normally ${k`C:\Program Files (x86)\vatSys`}. Use <strong>Browse...</strong> to pick another one.`,
  "Click <strong>Switch to 64-bit</strong>. If the vatSys folder isn't writable (Program Files isn't, by default), Windows asks for administrator permission and the tool carries on as administrator.",
  "Start vatSys as usual. Task Manager no longer shows \"(32 bit)\" next to it.",
], true)}
<p>To undo it, run <code>vatSys64.exe</code> and click <strong>Restore 32-bit</strong>. The tool needs Windows 10 or 11 (64-bit), and an Internet connection the first time, to download the 64-bit libraries.</p>
<h3>What it changes</h3>
${table(["What", "Change"], [
  [`${k`vatSys.exe`} and the other .NET assemblies flagged x86`, `The ${k`32BITREQUIRED`} flag is cleared, the same as ${k`CorFlags /32BITREQ-`}. The code is untouched.`],
  ["CefSharp and CEF (the embedded browser)", "Replaced with the official x64 build of the same version"],
  [k`e_sqlite3.dll`, "Replaced with the official x64 build of the same version"],
  ["Opus (the Mumble codec)", `A 64-bit ${k`opus.dll`} is added next to the 32-bit one`],
  [`Plugins in ${k`bin\Plugins`} and in each profile's ${k`Plugins`} folder (optional)`, "The x86 flag is cleared so 64-bit vatSys can load them. They keep working in 32-bit vatSys too."],
])}
${list([
  "Downloads are checked against known SHA-256 hashes.",
  `Every replaced file is backed up to ${k`<vatSys folder>\vatSys64-backup`}. <strong>Restore 32-bit</strong> puts each file back byte for byte, removes the added files and deletes the backup. Files that changed since (after a vatSys update, say) are left alone.`,
  "The vatSys path stays the same, so 32-bit and 64-bit vatSys share the same settings.",
  `The log (${k`vatSys64.log`}) and the download cache are kept next to ${k`vatSys64.exe`}.`,
])}
<h3>After a vatSys update</h3>
<p>The vatSys installer, or its Repair option, can put 32-bit files back. Run vatSys64 again and click <strong>Switch to 64-bit</strong>. The status line shows when the installation is 32-bit or mixed. Plugins you install later that are flagged 32-bit only are fixed the same way.</p>
<h3>Known limitations</h3>
${list([
  "vatSys uses roughly 30 to 50% more memory in 64-bit, because pointers are twice as large, but there is no 4 GB ceiling.",
  "Plugins that ship their own 32-bit native DLLs, or are written in C++/CLI, can't run in 64-bit vatSys. The log lists them.",
  "With a monitor placed above the main monitor (negative Y coordinates), vatSys' mouse handling can throw an error in 64-bit. Single monitors and side-by-side setups are fine.",
])}`,
  },
  {
    id: "aliasd",
    title: "aliasd",
    repo: "aliasd",
    body: `
<p>CRC and VRC style text aliases for the vatSys message boxes, plus a callsign box that puts the selected aircraft's callsign in front of everything you send.</p>
<h3>Install</h3>
<p>Extract the <code>aliasd</code> folder from ${k`aliasd-vX.Y.Z.zip`} into one of the <a href="#install">Plugins folders</a> and start vatSys. The plugin adds <strong>Tools → Aliases</strong>, which shows how many aliases are loaded and has <strong>Reload Aliases</strong> and <strong>Open Plugin Folder</strong>.</p>
<h3>Aliases</h3>
${list([
  `Type ${k`.rbc`} and press Enter: it is replaced with the full text but not sent. Press Enter again to send it.`,
  `Aliases work anywhere in a message: ${k`AAL27 .rbc`} becomes ${k`AAL27 Readback correct.`}`,
  `If any ${k`.word`} in the message isn't a known alias, the message is not sent. The box turns red and the vatSys Error Window says why.`,
  `Arguments: ${k`.climb FL350`} fills ${k`$1`} with ${k`FL350`}.`,
  `Variables are filled from vatSys: ${k`$squawk`}, ${k`$arr`}, ${k`$dep`}, ${k`$route`}, ${k`$cruise`}, ${k`$alt`}, ${k`$calt`}, ${k`$callsign`}, ${k`$com1`}, ${k`$freq(XX)`}, ${k`$radioname(XX)`}, ${k`$uc()`} and more.`,
  "Variables that can't be filled are selected after the alias expands. Type to replace one, press <strong>Tab</strong> or <strong>Shift+Tab</strong> for the next or previous one, or use the left and right arrow keys to jump between them.",
])}
<h3>Callsign box</h3>
<p>A small box to the left of the VSCS and chat message boxes. It follows the aircraft selected in vatSys. With nothing selected, type a callsign in the message box and press <strong>Tab</strong> to move it into the box; a later selection replaces it. Every message you send starts with it (${k`{cs}, {msg}`} by default). <strong>Esc</strong> clears the box and deselects the aircraft on the radar.</p>
<h3>Alias files</h3>
<p>The plugin reads <code>Alias.txt</code> in its own folder, which ships with the ZLA aliases. Replace it with your own file; CRC alias files from ${k`%LOCALAPPDATA%\CRC\Aliases`} work as they are. To read other files, list them in ${k`AliasPlugin.ini`}:</p>
${block`
AliasFile=%LOCALAPPDATA%\CRC\Aliases\ZLA.txt
AliasFolder=D:\MyAliases   ; reads Alias.txt in that folder
`}
<p>${k`Alias.example.txt`}, next to the DLL, documents the full syntax and every variable.</p>
<h3>Settings in AliasPlugin.ini</h3>
${table(["Key", "Default", "What it does"], [
  [k`AliasFile`, "", "A specific alias file. Can be repeated."],
  [k`AliasFolder`, "plugin folder", `A folder containing ${k`Alias.txt`}. Can be repeated.`],
  [k`TransitionAltitude`, k`11000`, `Altitudes at or above this are shown as ${k`FLxxx`}`],
  [k`ChatWindowOnly`, k`false`, `${k`true`} expands aliases in message windows only`],
  [k`CallsignBox`, k`true`, "Shows the callsign box"],
  [k`CallsignBoxWindows`, k`VSCSWindow,ChatWindow`, "Windows that get a callsign box"],
  [k`CallsignFormat`, k`{cs}, {msg}`, "How the callsign is put in front of the message"],
  [k`Debug`, k`false`, `Logs key handling to ${k`Documents\vatSys Files\AliasPlugin_log.txt`}`],
])}`,
  },
  {
    id: "better-ground-window",
    title: "Better Ground Window",
    repo: "better-ground-window",
    body: `
<p>Additions to the Ground (ASMGCS) window: an ICAO box for jumping between airports, Unlimited Zoom for Ground windows and the main ASD, and a Top-Down Mode for working TWR and GND from a radar position.</p>
<h3>Install</h3>
<p>Extract the release zip into one of the <a href="#install">Plugins folders</a>, so you end up with ${k`Plugins\BetterGroundWindow\BetterGroundWindow.dll`}, then restart vatSys and open a Ground window. The zip also contains an install script:</p>
${block`
.\Install-BetterGroundWindow.ps1 -ProfileName "ZBPE FIR Beijing"
.\Install-BetterGroundWindow.ps1 -VatSysBin "C:\Program Files (x86)\vatSys\bin"
.\Install-BetterGroundWindow.ps1 -ProfileName "ZBPE FIR Beijing" -Uninstall
`}
<p>Profile maintainers can ship the <code>BetterGroundWindow</code> folder inside their profile's <code>Plugins</code> folder. It needs no other files and no changes to the profile XML.</p>
<h3>Airport box</h3>
${list([
  "Type an ICAO code in the box in the Ground window's menu bar and press Enter to open that airport's ground position. <strong>Esc</strong> clears the box.",
  "The ▼ menu lists the last 15 airports you opened, newest first. <strong>Clear History</strong> empties it.",
  "If the code is wrong, or the profile has no ground position for it, the box turns the vatSys warning colour.",
  "When an airport has several ground positions, the plugin picks the one named exactly after the code, then one whose name starts with it, then the first alphabetically. The others stay in the <strong>Position</strong> menu.",
])}
<h3>Unlimited Zoom</h3>
<p>vatSys limits a Ground window to 0.1 to 30 NM and the main ASD to no closer than 10 NM. <strong>Tools → Unlimited Zoom</strong> in a Ground window (or the settings window) widens both to 0.01 to 9999 NM. Extra ASD windows keep vatSys' limits. It works with the range keys, the zoom box, Default and Restore, and the mouse wheel from <a href="#drag-and-zoom">Drag and Zoom</a>, which then zooms in fractional steps instead of stopping at 2 NM. Zooming the main ASD in close doesn't shrink your network visibility range. When you turn it off, a display zoomed past the normal limits snaps back inside them.</p>
<h3>Top-Down Mode</h3>
<p>Turn it on with <strong>Ctrl+T</strong> in any vatSys window, from <strong>Tools → Top-Down Mode</strong> in a Ground window, or from the settings window. It is off every time vatSys starts. While it is on:</p>
${list([
  "Aircraft on the ground with no Mode C and no coupled flight plan get a small Ground label with their callsign, on Ground windows and on the main ASD. vatSys normally draws them as a bare symbol.",
  "While the main ASD range is within the Top-Down Range (80 NM by default, 1 to 500 NM in the settings), aircraft on the ground are drawn on the main ASD the way a Ground window draws them, with airborne traffic as normal tracks on top.",
  "In the same range, the main ASD shows the ground maps of every airport in view, so you don't need a Ground window open.",
  "Ground labels on the main ASD can be moved as in a Ground window: right-click the aircraft, move the mouse, click again. The position is shared with the Ground windows.",
  "It is display only. Flight plans, coupling, strips and the profile XML are not touched, and the extra labels can't be clicked.",
])}
<p>The main window's <strong>Maps</strong> menu also gets a <strong>Ground Maps</strong> submenu with every airport's ground maps, with or without Top-Down Mode.</p>
<h3>Settings</h3>
<p>Open <strong>Settings → Better Ground Window</strong> in the main window, or <strong>Tools → Better Ground Settings</strong> in a Ground window. Besides the options above, it has <strong>Scale Marker</strong> (the range scale vatSys draws on radar screens) and <strong>Auto-Close Menus</strong>, on by default, which closes drop-down menus left open in other vatSys windows. <strong>Close All</strong> closes every open drop-down at once. Click the key button to change the Top-Down key; <strong>Reset</strong> restores Ctrl+T. Settings and the airport history are kept in ${k`%APPDATA%\BetterGroundWindow`}.</p>`,
  },
  {
    id: "discord-rp",
    title: "Discord-RP",
    repo: "Discord-RP",
    body: `
<p>Shows your vatSys session as your Discord status: <em>Idle</em> while you aren't connected, your callsign (for example ${k`ZBAA_TWR`}) while you control, and <em>Watching your six</em> as a VATSIM observer. The elapsed time only resets when your connection or callsign changes, and the plugin reconnects by itself when Discord restarts. No bot token or Discord SDK is needed.</p>
<h3>Install</h3>
<p>The zip has the same layout as the vatSys folder. Extract it straight into the folder that contains ${k`bin\vatSys.exe`} (normally ${k`C:\Program Files (x86)\vatSys`}) and let Windows merge the folders. You end up with:</p>
${block`
<vatSys>\bin\Plugins\Discord-RP\Discord-RP.dll
<vatSys>\bin\Plugins\Discord-RP\presence.json
<vatSys>\bin\Plugins\Discord-RP\app.ico
`}
<p>To use it in one profile only, copy those three files to ${k`Documents\vatSys Files\Profiles\<profile>\Plugins\Discord-RP`} instead. Restart vatSys. Discord Desktop has to be running, with activity sharing turned on in Discord's privacy settings; it can start before or after vatSys.</p>
<h3>Upgrading from 1.0.x</h3>
<p>Up to 1.0.3 the plugin was ${k`DiscordRichPresence\VatSys.DiscordRichPresence.dll`}. Delete every old <code>DiscordRichPresence</code> folder, in ${k`bin\Plugins`} and in each profile, before starting vatSys, or vatSys loads both.</p>
<h3>Changing the text</h3>
<p>${k`presence.json`} holds the Discord application ID and the text for each state:</p>
${block`
{
  "ApplicationId": "1559498001934975076",
  "LargeImageKey": "vatsys",
  "LargeImageText": "vatSys",
  "IdleDetails": "Idle",
  "IdleState": "Radar on standby",
  "ObserverDetails": "Watching your six",
  "ObserverState": "Eyes on the skies"
}
`}
<h3>If the status flashes up and disappears</h3>
<p>The log is in ${k`%LOCALAPPDATA%\Discord-RP\presence.log`}. Close vatSys, remove any old <code>DiscordRichPresence</code> folders and other Discord presence plugins, keep a single <code>Discord-RP</code> folder, check that Discord Desktop is running with activity sharing on, and start vatSys again.</p>`,
  },
  {
    id: "drag-and-zoom",
    title: "Drag and Zoom",
    repo: "drag-and-zoom",
    body: `
<p>Pan the ASD by dragging with a mouse button of your choice and zoom with the mouse wheel. The map stays where you leave it.</p>
<h3>Install</h3>
<p>Extract the <code>vatSys.DragAndZoom</code> folder from ${k`vatSys.DragAndZoom-<version>.zip`} into one of the <a href="#install">Plugins folders</a>. The plugin keeps its settings and log in the same folder as the DLL.</p>
${list([
  `Coming from v2.0.0, which shipped as a bare DLL: delete the old ${k`vatSys.DragAndZoom.dll`} that sits directly in ${k`Plugins`}.`,
  `Coming from Persistent Pan (up to v1.4.0): delete every ${k`vatSys.PersistentPan.dll`}, or both plugins handle the mouse. To keep your settings, copy ${k`PersistentPan.settings`} into the new folder before starting vatSys.`,
  "The older right-button-only Drag-and-zoom plugin is replaced by this one. Select Right Button as the pan button to get its behaviour.",
])}
<h3>Use</h3>
<p>Hold the pan button over the ASD, drag the map and let go. Scroll the wheel to zoom, within vatSys' own range limits.</p>
<h3>Settings</h3>
<p>Open <strong>Settings → Drag and Zoom → Settings...</strong>. <strong>Settings → Drag and Zoom → Plugin state</strong> switches the plugin between Active and Inactive; Inactive gives vatSys its own mouse handling back without a restart.</p>
${table(["Setting", "What it does"], [
  ["Pan Button", "Click the capture button and press the button you want: Middle (default), Left, Right, XButton 1 or XButton 2. With any button other than Middle, vatSys gets its normal middle-button functions back."],
  ["Keep Normal Click", "On by default, for pan buttons other than Middle. A press released without moving reaches vatSys as a normal click, so left-click still selects tracks. The map only pans once you drag a few pixels. Turned off, every press pans."],
  ["Disable Zoom Box", "Stops vatSys' right-click zoom box. Other right-click functions, such as moving a label, keep working. Always on when Right Button is the pan button."],
  ["Settings shortcut", "Optional key combination that opens this window. Click the capture button, press the keys, release them and save. Esc, Backspace, Delete or a middle-click clears it."],
])}
<p>While a two-click vatSys function is in progress (moving a label, the zoom box, BRL, reroute), the next press of the pan button goes to vatSys to finish it. <strong>Save</strong> keeps your changes in ${k`DragAndZoom.settings`}; <strong>Cancel</strong> drops them.</p>
<h3>Log</h3>
<p>${k`DragAndZoom.log`}, next to the DLL, records loading, settings changes and mouse input. If no log appears, the DLL didn't load: see <a href="#unblock">Plugin not loading?</a></p>`,
  },
  {
    id: "rdf-plugin",
    title: "RDF",
    repo: "RDF-Plugin",
    body: `
<p>A radio direction finder. When a pilot transmits on a frequency you receive, RDF draws a ring around that aircraft on the ASD. If the aircraft is off screen, it draws a line from the display centre towards it and shows the callsign at the edge. It reads vatSys' own AFV client, so no standalone AFV client is needed.</p>
<h3>Install</h3>
<p>The plugin is a single file, ${k`vatSys.RDFPlugin.dll`}. Put it in either <a href="#install">Plugins folder</a> (a subfolder such as ${k`Plugins\RDF`} works too) and restart vatSys. <em>RDF</em> then appears in the plugin list in the About window.</p>
<h3>What it shows</h3>
${list([
  "One pilot transmitting: a ring around the track, white by default.",
  "Several pilots at once: every one of them gets a ring in the simultaneous colour, red by default, and off-screen callsigns are stacked along the edge.",
  `A <strong>LAST TX</strong> line at the bottom of the VSCS window with the last stations heard and their frequencies, such as ${k`LAST TX  QFA1 124.400  VOZ2 128.000`}. Stations that are still talking are backed with the receiving colour.`,
  "It works on every ASD window and on the ground display.",
  `Optional: a label item. Add an item with ${k`Type="RDF"`} to the profile's ${k`Labels.xml`} to show a boxed ${k`RX`} while the aircraft transmits.`,
])}
<h3>Settings</h3>
<p>The main menu has <strong>Settings → RDF</strong>:</p>
${list([
  "<strong>Enabled</strong> turns the ASD highlighting on or off.",
  "<strong>Show LAST TX in VSCS</strong> shows or hides the LAST TX line.",
  "<strong>Ring size</strong> picks a ring radius from 20 to 100 px.",
  "<strong>Settings...</strong> has the colours, any ring size from 5 to 500 px, line width, the off-screen indicator (line from centre, edge pointer or none), the recall key, how long to keep the last transmission highlighted, and track recolouring.",
])}
<p>The recall key shows the last transmitting aircraft again and is off by default. Click <strong>HOLD TO RECALL</strong> and press a key or mouse button; <strong>CLEAR</strong> turns it off. The key has to be held for 400 ms (adjustable), so ordinary middle-clicks don't bring back old rings. If you also pan with the middle button in Drag and Zoom, a long pan triggers the recall.</p>
<p>RDF also adds a <strong>VHF effects</strong> tick box to the Emulation section of vatSys' <strong>Audio Settings</strong>. Untick it to turn off the simulated radio sound (band-pass filter, noise and crackle) on received voice. This also turns off the HF noise of Realistic HF.</p>
<p>Settings are saved in ${k`RDFPlugin.xml`} next to the DLL, or in ${k`Documents\vatSys Files`} if that folder isn't writable. Colours accept ${k`#RRGGBB`} or the EuroScope ${k`R:G:B`} format.</p>
<h3>Test mode</h3>
<p>To check the display without a network connection, create ${k`RDFPlugin.json`} next to the DLL containing ${k`{ "EnableTest": true }`} and restart vatSys. <strong>Test on selected track</strong> then simulates the selected aircraft transmitting for 5 seconds.</p>`,
  },
  {
    id: "vch",
    title: "VCH",
    repo: "VCH",
    body: `
<p>Virtual Controller Helper, ported from the EuroScope plugin ${`<a href="https://github.com/DrFreas/VCH" target="_blank" rel="noopener noreferrer">DrFreas/VCH</a>`}. It adds label items that remind you of pending requests, hold-short instructions, landing clearances and anything else you want to remember about a flight, plus a ground list window.</p>
<h3>Install</h3>
<p>Extract the <code>VCH</code> folder from ${k`VCH-<version>.zip`} into one of the <a href="#install">Plugins folders</a> and restart vatSys. Then add the label items to your profile.</p>
<h3>Label items</h3>
<p>Add the items to any ${k`<Label>`} in the profile's ${k`Labels.xml`}:</p>
${table(["Type", "Shows", "Click"], [
  [`${k`VCH_REQ`}, ${k`VCH_REQ_SHORT`}`, `Pending request, as ${k`R1C`} or ${k`C1`}. The number is the order requests of that type came in.`, "Left: request menu. Right: ground state menu."],
  [k`VCH_REQ_TIME`, "Minutes since the request: grey, yellow after 2, red after 5", "Same as above"],
  [k`VCH_HOS`, "Hold short, up to 5 characters", "Left: hold short menu"],
  [`${k`VCH_CTL`}, ${k`VCH_CTL_ACTIVE`}`, "Cleared to land: red until you click it, then green", "Left: switch CTL"],
  [k`VCH_CFT`, "Cleared for takeoff", ""],
  [`${k`VCH_REM`}, ${k`VCH_REM_ACTIVE`}`, "A personal reminder flag", "Left: switch reminder"],
  [k`VCH_STATE`, `Ground state: ${k`CLR`}, ${k`STUP`}, ${k`PUSH`}, ${k`TAXI`}, ${k`DEPA`}`, "Ground state menu"],
])}
<p>VCH only handles a mouse button the item leaves empty, so leave ${k`LeftClick`} and ${k`RightClick`} blank for the VCH functions. A ground label line could look like this:</p>
${block`
<Item Type="LABEL_ITEM_ACID" LeftClick="Label_Move" MiddleClick="Label_Extend_Toggle" RightClick="Label_ACID_Menu"/>
<Item Type="VCH_REQ" LeftClick="" MiddleClick="" RightClick="" LeftPadding="1"/>
<Item Type="VCH_REQ_TIME" LeftClick="" MiddleClick="" RightClick="" LeftPadding="1"/>
<Item Type="VCH_HOS" LeftClick="" MiddleClick="" RightClick="" LeftPadding="1"/>
`}
<p>The same types work in ${k`Strips.xml`} as ${k`<StripItem Type="VCH_REQ"/>`}, but only for display, because vatSys doesn't pass strip clicks to plugins.</p>
<h3>Requests</h3>
<p>Requests are Clearance (green), Startup and Pushback (yellow), Taxi (orange) and Departure (red). They blink about every 5 seconds unless you turn blinking off. A request clears itself when the clearance flag is set, when the ground state reaches it, when the aircraft starts moving (over 20 kt, or 50 kt for a departure request), when someone else tracks it, or 30 minutes after the aircraft was last seen.</p>
<p>The request menu sets or removes a request, and with one pending, shows its place in the queue (<em>Sequence C2 of 4</em>). Type a new place and press Enter, or use the move entries, to reorder it. vatSys has no ground states, so VCH keeps its own (CLR, STUP, PUSH, TAXI, DEPA) in the <strong>Ground state</strong> submenu.</p>
<p>CTL appears for aircraft you track within 40 NM of the destination at 40 kt or more, and clears itself after landing. CFT appears while the aircraft is in DEPA, within 2 NM of its origin and slower than 30 kt.</p>
<h3>Ground list</h3>
<p><strong>Windows → VCH Ground List</strong> opens a EuroScope-style list of every aircraft on the ground, drawn over the radar with a see-through background. Click <code>#</code> or the callsign to move an aircraft in the list, and the STS, REQ and HS columns to change its state, request and hold short. Right-click the title bar for the airport filter (for example ${k`ZBAA ZBAD`}), the background and <strong>Always on top</strong>. Colours are under <strong>Settings → VCH → Ground list colours</strong>.</p>
<h3>Settings and saved state</h3>
<p><strong>Settings → VCH</strong> replaces the original ${k`.vch`} chat commands: blinking, request menu options, leading zeros, CTL and CFT distances, reminder texts and colours. Requests, states, flags and the list order are saved to ${k`%APPDATA%\VCH\state.txt`} and restored after a disconnect or a restart. <strong>Clear All</strong> removes every request and flag. VCH keeps this data locally, so other controllers don't see it, and it makes no network requests.</p>`,
  },
];

