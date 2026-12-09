# CHUNK

Saved chunk data of a world: the database in the `db` folder, including custom dimension mappings and command block contents.

Runs for: world.

## Summary

| ID | Slug | Severity | Description |
|---|---|---|---|
| CHUNK/101 | dimension-table-missing | error | Custom dimension chunk data with no DimensionNameIdTable |
| CHUNK/201 | unknown-command | error | Command block command is not a built in command |
| CHUNK/202 | database-file-unreadable | error | A db folder file cannot be parsed |
| CHUNK/203 | chunk-record-unreadable | error | A block entity or actor record cannot be parsed |
| CHUNK/301 | dimension-mapping-unclaimed | warning | DimensionNameIdTable entry with no chunk data |
| CHUNK/501 | command-from-older-version | recommendation | Command block command is from a version older than 1.20.0 |

## CHUNK/101 dimension-table-missing

The world has chunk data for a custom dimension but no `DimensionNameIdTable` key. Custom dimension ids start at 1000.

Fix: open and save the world in a game version that supports the dimension so the entry is written, or remove the chunk data.

## CHUNK/201 unknown-command

A command block contains a command that is not a built in command. Namespaced commands are not checked, because script API commands are always namespaced. Every record is scanned, with no limit.

Fix: replace the command with a valid built in command. Use `--skip CHUNK` when the scan of a very large world is too slow.

## CHUNK/202 database-file-unreadable

A `.ldb` or `.log` file in the world `db` folder cannot be parsed as world database data, for example because the file is truncated or damaged. One finding for each file, with the parse error in the message. The records of that file are not read, so the other CHUNK checks do not see them.

Fix: export the world again from the game so the `db` folder is written completely.

## CHUNK/203 chunk-record-unreadable

A block entity record or an actor record in the world `db` folder cannot be parsed as NBT, for example because the value is truncated. These are the records that contain command blocks and command block minecarts. One finding for each record, reported on the `db` folder file that contains the newest version of the record, with the record and the parse error in the message. A block entity record is described by its chunk coordinates and dimension id, an actor record by the bytes of its key after `actorprefix` in hexadecimal. Block entities before the damaged part of a record are still read, so the other CHUNK checks see them. Other record types are not parsed and not checked.

Fix: export the world again from the game so the `db` folder is written completely.

## CHUNK/301 dimension-mapping-unclaimed

`DimensionNameIdTable` has an entry for a custom dimension with no chunk data. Ids below 1000 are not checked.

Fix: remove the unused dimension, or visit it in the game so chunk data is generated.

## CHUNK/501 command-from-older-version

A command block command was saved with a command version older than 1.20.0. Command version 33 corresponds to 1.20.0. Every record is scanned, with no limit.

Fix: open each reported command block in a current game version and save it again. Use `--skip CHUNK` when the scan of a very large world is too slow.
