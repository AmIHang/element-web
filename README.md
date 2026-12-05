<p align="center"><img src="apps/desktop/build/icon.png" alt="" width="128" height="128"></p>

# Unbranded Pilot

_Vibe-coded, unsellable and now guaranteed free of trade marks._

Unbranded Pilot is a personal hobby project: a Matrix desktop client for Windows with a built-in AI agent. It is a
fork of the open-source [Element Web and Element Desktop](https://github.com/element-hq/element-web) code.

> [!NOTE]
> Unbranded Pilot is **not** an Element product. It is not made, endorsed, supported or reviewed by Element Creations
> Ltd. "Element" and the Element logo are trade marks of Element Creations Ltd and are not used for this project. If
> you want Element, get it from [element.io](https://element.io).

## What it adds

- **Agent mode:** an AI agent can answer direct messages for you, with its own instructions for each chat partner,
  kept as Markdown files in `Documents\Unbranded Pilot\contacts`. Its replies are marked as written by the agent, and
  it never answers in a chat you have open.
- **Writing help:** a prompt button in the composer has the agent write a message from a short instruction, and reply
  suggestions offer ready-made answers.
- **Chat summaries:** the room header can summarise the latest messages of a chat.
- **Tasks:** tasks the agent finds in a chat can be added to BRSOrganizer.
- **Search:** an optional substring search for the messages of encrypted rooms, beside the usual word search.
- **Look:** an accent colour of your choice, and room list sections that can be turned off.

The agent runs with the GitHub Copilot or Anthropic (Claude) account on your computer. Its data stays on your
computer, in `%LOCALAPPDATA%\Unbranded Pilot`, and is never stored on the homeserver.

## Installing

Builds for Windows are attached to the [releases](https://github.com/AmIHang/element-web/releases). They exist so that
the author doesn't have to build the installer by hand, and come with no promises:

- The installers are **unsigned**, so Windows SmartScreen warns before running them.
- There is no update server. The app tells you when a newer release is on GitHub.
- It installs beside Element Desktop and keeps its data apart from it.

Data of the earlier name "Element Pilot" is moved to the new name the first time the app starts.

## Building

See [apps/desktop/pilot/README](apps/desktop/pilot/README) for how the Windows client is built and released, and
[AGENTS.md](AGENTS.md) for the commands to lint and test the code. The upstream
[developer guide](developer_guide.md) applies to everything else.

## Upstream

The code this project is based on is [element-hq/element-web](https://github.com/element-hq/element-web), and newer
versions of it are merged in from time to time. Issues with Unbranded Pilot belong in
[this repository](https://github.com/AmIHang/element-web/issues), not upstream.

## Copyright & License

Copyright (c) 2014-2017 OpenMarket Ltd
Copyright (c) 2017 Vector Creations Ltd
Copyright (c) 2017-2025 New Vector Ltd

The upstream code is multi licensed by New Vector Ltd (Element). It can be used either:

(1) for free under the terms of the GNU Affero General Public License (as published by the Free Software Foundation,
either version 3 of the License, or (at your option) any later version); OR

(2) for free under the terms of the GNU General Public License (as published by the Free Software Foundation, either
version 3 of the License, or (at your option) any later version); OR

(3) under the terms of a paid-for Element Commercial License agreement between you and Element (the terms of which may
vary depending on what you and Element have agreed to).

The changes made in this fork are available under the GNU Affero General Public License version 3 or the GNU General
Public License version 3, like the upstream code. An Element Commercial License does not cover them.

Unless required by applicable law or agreed to in writing, software distributed under the Licenses is distributed on an
"AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the Licenses for the
specific language governing permissions and limitations under the Licenses.
