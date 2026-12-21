# SuperGun image sharing flows

Screenshot alone carries no evidence and cannot be included in the conversation.
The sharing flow is therefore flag-gated in the editor:

| Flag | Flow | Default |
|---|---|---|
| `editor.reproduceScreen` | Open the same screen, route state and files in the editor from a comment link. No screenshot needed. | OFF |
| `comment.attachVideo` | Attach an `.mp4` recording to a comment. Content-addressed blob (`editor/{sha256}`). | OFF |
| `comment.attachImage` | Attach a `.png`/`.jpg` screenshot to a comment when video is too heavy. Same blob path. | OFF |

Flags are per-project (`sharingFlags` on the project record). The server rejects
uploads and reproduce requests while the corresponding flag is off.
Commands: `com.etzhayyim.apps.editor.attachCommentMedia`,
`com.etzhayyim.apps.editor.reproduceScreen`.
Composite mock: `assets/supergun/supergun-sharing-flows.png` (source `.svg`).
