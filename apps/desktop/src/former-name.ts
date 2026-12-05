/*
Copyright 2026 amy

SPDX-License-Identifier: AGPL-3.0-only OR GPL-3.0-only OR LicenseRef-Element-Commercial
Please see LICENSE files in the repository root for full details.
*/

import fs from "node:fs";
import path from "node:path";

/**
 * Renames the data folders the app kept under its former product name to its current one, so that renaming the app
 * keeps the login, the keys and the agent's data. Each of `parentDirs` may hold a folder named after the product,
 * such as the roaming and local application data and the documents. A folder is only renamed when the one with the
 * current name doesn't exist yet, so data of the current name is never overwritten.
 *
 * @param formerName - the former product name, such as "Element Pilot"
 * @param currentName - the current product name, the name of the user data folder
 * @param parentDirs - the folders that may hold a folder named after the product; undefined ones are skipped
 */
export function moveDataOfFormerName(
    formerName: string,
    currentName: string,
    parentDirs: Array<string | undefined>,
): void {
    if (formerName === currentName) return;
    for (const parentDir of parentDirs) {
        if (!parentDir) continue;
        const from = path.join(parentDir, formerName);
        const to = path.join(parentDir, currentName);
        if (!fs.existsSync(from) || fs.existsSync(to)) continue;
        try {
            fs.renameSync(from, to);
            console.log(`Moved ${from} to ${to}`);
        } catch (e) {
            // An app of the former name may still be running and hold files open; the data stays where it is then.
            console.warn(`Could not move ${from} to ${to}`, e);
        }
    }
}
