/*
 * legal.html. The same text is kept as Markdown outside this repository for use in the plugin
 * repositories; change both together.
 */
import { k, list } from "./markup.ts";

export const legalIntro = "The plugins and tools published by Jurinas-vatsys-plugins, including vatSys64, are unofficial community software. They are developed independently and are not affiliated with, endorsed by, sponsored by, or officially associated with vatSys, Sawbe, VATSIM, Inc., or any of their developers, owners, administrators, or affiliated organizations.";

export const legalSections: { id: string; title: string; body: string }[] = [
  {
    id: "what-vatsys64-changes",
    title: "1. What vatSys64 changes",
    body: `
<p>vatSys64 edits the .NET Common Language Runtime (CLR) header of a vatSys installation on your own computer. It clears the ${k`32BITREQUIRED`} flag (the setting that ${k`CorFlags`} changes) so that vatSys can attempt to run as a 64-bit process. So that it can run that way, vatSys64 also replaces vatSys's 32-bit native libraries with the official 64-bit builds of the same versions, and backs up every file it replaces.</p>
<p>vatSys64 does not convert, recompile or rewrite the source code or intermediate language (IL) of vatSys, and it does not provide or distribute a copy of vatSys.</p>
<p>The other plugins load through the vatSys plugin interface. Some of them, such as RDF and Better Ground Window, also patch vatSys code in memory while vatSys is running. They do not change vatSys's files.</p>
<p>vatSys, including its source code, binaries, trademarks, logos and other intellectual property, remains the property of its copyright holders.</p>`,
  },
  {
    id: "intellectual-property",
    title: "2. Intellectual property and copyright",
    body: `
<p>All rights to vatSys and its materials remain with their owners. This project claims no ownership of, and no rights to, vatSys.</p>
<p>These tools are intended to be developed and used in a way that respects intellectual property law, including, where applicable:</p>
${list([
  "17 U.S.C. § 102(b): copyright protection does not extend to any idea, procedure, process, system, method of operation, concept, principle or discovery.",
  "17 U.S.C. § 117: limitations on exclusive rights in computer programs, including certain copies and adaptations made by the owner of a copy of a program under specified conditions.",
  "17 U.S.C. § 1201: the rules of the Digital Millennium Copyright Act (DMCA) on circumventing copyright protection systems.",
])}
<p>Nothing in this notice claims that these provisions permit every modification or use of third-party software. You remain responsible for complying with copyright law, software licenses and any contractual restrictions that apply to you.</p>`,
  },
  {
    id: "vatsim",
    title: "3. VATSIM network rules",
    body: `
<p>Section A7 of the VATSIM Code of Conduct requires members to use VATSIM-approved software when connecting to or interfacing with the VATSIM network. Section 4.2.2 of the VATSIM User Agreement also sets requirements for using approved software to communicate with the network.</p>
<p>vatSys is an approved ATC client. That approval should not be taken to cover modified or unofficial versions of vatSys.</p>
<p>VATSIM and the vatSys developers have not reviewed, certified, authorized or approved this project. Ask the vatSys developers or VATSIM for clarification before you use a modified vatSys executable on the network.</p>`,
  },
  {
    id: "no-warranty",
    title: "4. No warranty",
    body: `
<p>This software is provided "as is" and "as available", without warranties of any kind, express or implied, including but not limited to warranties of merchantability, fitness for a particular purpose, compatibility, reliability or non-infringement.</p>
<p>The developer does not guarantee that a modified vatSys will work correctly, or that these tools will stay compatible with future versions of vatSys, Windows, .NET or third-party dependencies.</p>
<p>You accept all risks of modifying and running third-party software, including crashes, data loss, unexpected behavior and incompatibility. Keep an unmodified backup of vatSys before you apply any changes.</p>`,
  },
  {
    id: "liability",
    title: "5. Limitation of liability",
    body: `
<p>To the maximum extent permitted by applicable law, the developer is not liable for any direct, indirect, incidental, consequential, special or other damages arising from the use, misuse, inability to use, or distribution of these tools.</p>
<p>This includes, without limitation, software malfunction, data loss, account restrictions, suspension of network access, and any other consequence of using modified third-party software.</p>`,
  },
  {
    id: "your-responsibility",
    title: "6. Your responsibility",
    body: `
<p>By downloading, installing or using these tools, you acknowledge and agree that:</p>
${list([
  "you are responsible for obtaining and keeping a legitimate copy of vatSys;",
  "you are responsible for complying with the vatSys EULA and its license terms;",
  "you will not redistribute copyrighted third-party software without permission;",
  "you understand that using a modified vatSys executable on the VATSIM network may raise compliance questions under VATSIM policies; and",
  "you alone are responsible for deciding whether your intended use is permitted under the laws and network policies that apply to you.",
])}`,
  },
  {
    id: "trademarks",
    title: "7. Trademarks and affiliation",
    body: `
<p>All trademarks, service marks, product names and logos mentioned here belong to their owners.</p>
<p>vatSys, Sawbe and VATSIM are named only to identify the software these tools work with. Naming them does not imply sponsorship, partnership, endorsement or any official relationship.</p>`,
  },
];

export const legalClosing = "These are independent community tools. They are not official vatSys modifications, VATSIM-approved software, or authorized products of Sawbe. Use them at your own risk.";
