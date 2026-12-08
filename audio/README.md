# British English audio

Each curriculum word has a bundled pronunciation clip in `en-gb-v1/` and a post-answer spelling clip in `spelling-en-gb-v1/`, served from the same origin. The earlier ea/ee and ph/f audio and timings are preserved; sh/ch and two special words were added for 16/10/2026. The list received on 19/10/2026 adds `cried`, `tied up`, `lied`, `night`, `frighten`, `light`, `tights`, `sky`, `fly`, and `dry` without changing any of the preceding 60 recordings or 30 timing entries. No text or learner data is sent to a speech service during ordinary playback.

## Added /aɪ/ audio — 19/10/2026

The ten entries received on this date use the same British-English voice and pacing documented below. These new recordings were synthesized with the Microsoft Edge speech service, composed from PCM segments, and encoded with FFmpeg as mono 24 kHz / 96 kb/s MP3 without embedded tags. `tied-up` is only an asset ID: the spoken phrase is **tied up**, and its spelling explicitly says **space** between D and U. Its timing map has seven entries, including that boundary.

| ID | Exact example sentence |
| --- | --- |
| cried | The baby cried. |
| tied-up | I tied up the parcel with string. |
| lied | He lied about eating the last biscuit. |
| night | The stars shine at night. |
| frighten | Loud noises can frighten the cat. |
| light | Please turn on the light. |
| tights | She wears blue tights. |
| sky | The sky is blue. |
| fly | Birds can fly. |
| dry | The towel is dry. |

All twenty files were decoded and their hashes checked. Cue alignment and the authored 1.25 s pre-word silence were independently measured. Three MP3 decodes include a measured quiet codec tail of 20, 23 or 41 frames: these are not claimed to be sample-identical to the authored PCM. No missing samples or shifted speech were accepted. This is technical validation, not a claim of listening on a physical tablet.

## Voice and pacing

- Synthesized stock voice: `en-GB-SoniaNeural` (British English).
- Word segments: synthesis rate `-25%`.
- Example sentences: synthesis rate `-35%`.
- Each recording contains the word, a 700 ms added pause, the contextual sentence, an 850 ms added pause, and the word again.
- Files are mono MP3, 24 kHz, 96 kb/s.
- Playback at `1` uses this deliberately slow recording. The **Más despacio** control plays it at `0.8`, preserving pitch where supported by the browser.

## Post-answer spelling clips

- The same `en-GB-SoniaNeural` voice synthesizes each English letter separately at `-10%` and the complete word at `-20%`. `read` uses the generation-only homophone `reed` for /riːd/.
- Each clip contains 550 ms of real silence between letter segments and 1.25 seconds of real silence after the final letter before the complete word. This avoids the distorted sound caused by aggressively slowing one continuous recording.
- Default spelling playback uses the prepared recording at `1`; **Deletrear más despacio** uses the mild `0.8` rate with pitch preservation where supported.
- The authored segment offsets, final-letter end and pre-word pause live in `spelling-timings.js`; they drive the visible highlight and clear it during the final pause.
- Spelling prompts are mapped from exact curriculum strings to fixed relative paths; caller-provided text never becomes an asset URL.
- The app requests these clips only in teaching/reveal feedback or after an answer, and only after final submission in the simulacro.

The original ea/ee sentences follow `getContextSentence` in `logic.js`. For `read`, the sentence is **I read every day.**, in the present tense. The generation-only homophone **reed** forces /riːd/ in every segment; the learner always sees the correct spelling **read**.

## Weekly ph/f audio — 02/10/2026

The ten additional IDs and sentences below are the exact confirmed lesson. This asset-only addition does not change curriculum data, playback mappings or application code. The pronunciation clips use the word at `-25%`, 0.70 s of added silence, the exact sentence at `-35%`, 0.85 s of added silence and the same word again. Spelling uses separately synthesized uppercase English letter names at `-10%`, 0.55 s PCM silence between letters, then 1.25 s PCM silence and the whole word at `-20%`. All new speech uses `en-GB-SoniaNeural`; no phonetic substitutions are used for this list.

| ID | Exact example sentence |
| --- | --- |
| dolphin | The dolphin jumps out of the water. |
| telephone | The telephone is ringing. |
| alphabet | I know the letters of the alphabet. |
| trophy | Our team won a trophy. |
| photograph | This photograph shows a sunny day. |
| elephant | The elephant has a long trunk. |
| pharmacy | We buy medicine at the pharmacy. |
| family | My family eats dinner together. |
| friends | My friends play with me. |
| people | The people are walking in the park. |

Generation uses Edge TTS 7.2.8 and FFmpeg 8.1. Existing matching letter-name source segments are reused; new source speech is generated only for missing letters, the new words and their exact sentences. Sources are decoded to mono 24 kHz PCM and trimmed only at the leading/trailing edges (forward trim, reverse, forward trim, reverse), retaining internal pauses. Exact PCM gaps are inserted, cue offsets are derived from sample counts, and each final clip is encoded once as 96 kb/s MP3 without identifying metadata.

Validation: all twenty new clips decode successfully and have the expected codec, channel count, sample rate and bit rate. FFmpeg `silencedetect=noise=-45dB:d=0.9` confirms the pre-word interval in all ten spelling binaries, within codec tolerance of 1.25 s; non-silent signal is independently required after `wordAt`. Original ea/ee binaries and cue entries are preserved. These checks establish playable assets and actual silence, not human listening or a physical-device test.

Recordings contain only the fixed lesson vocabulary and generic example sentences. They do not contain names, personal information, or learner responses. They are generated synthetic speech, not recordings of a person participating in the app.

## Weekly sh/ch audio — 16/10/2026

The new lesson adds the exact words below, using the same stock British voice `en-GB-SoniaNeural`. Pronunciation uses word segments at `-25%`, a 0.70 s PCM gap, the exact sentence at `-35%`, a 0.85 s PCM gap and the word again. Spelling uses uppercase letter names at `-10%`, 0.55 s PCM gaps between letters, a 1.25 s PCM gap before the final word at `-20%`. No phonetic substitutions are used. The forty earlier recordings and their cue entries are unchanged.

| ID | Exact example sentence |
| --- | --- |
| shorts | I wear shorts on a sunny day. |
| shops | There are three shops on this street. |
| shells | We found shells on the beach. |
| shoes | I put on my shoes. |
| chops | There are two chops on the plate. |
| cheese | I like cheese in my sandwich. |
| child | The child is reading a book. |
| chess | We play chess together. |
| you | You are my friend. |
| your | This is your bag. |

Generated with `edge-tts` 7.2.7, FFmpeg 7.0.2 (`imageio-ffmpeg` 0.6.0), and independently inspected with FFprobe 8.1. Sources are decoded to mono 24 kHz signed 16-bit PCM and edge-trimmed forwards and backwards, retaining internal pauses. Each final clip is encoded once as mono 24 kHz / 96 kbps MP3 with metadata stripped. The new `spelling-timings.js` entries are derived from the actual integer PCM frame counts.

All twenty new recordings fully decode. All ten spelling binaries contain a detected silent interval covering the authored pre-word pause and non-silent final-word audio after `wordAt`. Nineteen clips decode to the exact authored frame count; the `your` spelling clip has an additional 43 quiet codec-tail frames (1.79 ms, -84.26 dBFS), with no missing frames or changed cues. These technical checks do not claim human listening or physical-device testing. Only fixed generic words and sentences were sent for synthesis; no personal recording or learner response was uploaded.

If a recording cannot be played, the application can fall back to slower browser speech and ultimately the existing visual help. The files are fetched on demand; the app does not promise offline availability before they have been loaded.

## Weekly i…e audio — 30/10/2026

This audio-only addition uses the ten confirmed words and exact sentences below. All eighty earlier MP3 files and forty cue entries are preserved. No curriculum, application code or playback mapping is changed by this asset handoff.

| ID | Exact example sentence |
| --- | --- |
| mice | The mice eat cheese. |
| rice | I eat rice with my lunch. |
| fire | The fire keeps us warm. |
| bike | I ride my bike in the park. |
| pine | The pine tree is tall. |
| five | I have five pencils. |
| line | Draw a straight line. |
| kite | My kite flies in the sky. |
| nine | There are nine stars. |
| slide | I go down the slide. |

The stock British voice is `en-GB-SoniaNeural`, generated using the Microsoft Edge speech service through `edge-tts` 7.3.1. FFmpeg 6.1.1 composes and encodes the clips. Pronunciation is word at `-25%`, 0.70 s of added PCM silence, the exact sentence at `-35%`, 0.85 s of added PCM silence, then the same word again. Spelling uses individual uppercase English letter names at `-10%`, 0.55 s of real PCM silence between letters, and 1.25 s of real PCM silence before the final whole word at `-20%`. No synthesis-only text substitutions are used for this lesson.

Twelve matching letter segments were reused from validated PCM after checking exact text, voice, rate, format, trimming provenance and sample hashes. Three missing letters and all new word/sentence segments were synthesized separately. New source speech is decoded to mono 24 kHz signed 16-bit PCM and trimmed only at its outside edges: the first and last samples above -50 dBFS retain 240 leading and 480 trailing guard frames, without deleting internal pauses. Timing entries are calculated from the integer sample counts of the actual assembled PCM. Each final file is encoded once as mono 24 kHz / 96 kbps MP3 with embedded metadata stripped.

Technical validation fully decodes all twenty new clips and checks their format, signal, metadata and hashes. FFmpeg `silencedetect=noise=-45dB:d=0.9` confirms a silent interval covering the authored 1.25 s pre-word gap in all ten spelling binaries, and every final whole-word segment has non-silent signal aligned with its PCM-derived cue. Detected silence can include quiet speech edges in addition to the inserted zeros.

Eighteen clips decode to the exact authored frame count. The `mice` spelling clip has 28 extra quiet codec-tail frames, and the `line` pronunciation clip has 5; independently measured tail peaks are below -80 dBFS. Diagnostic encodings and a waveform-offset search confirm an end-only codec tail, not missing samples or shifted speech. These two decodes are not claimed to be sample-exact, and neither the delivered clips nor their cues were padded to hide the difference.

The corrected `slide` entry uses two newly composed recordings: pronunciation with “I go down the slide.” and the five letter names S–L–I–D–E followed by the whole word. Its five onset cues are derived from the new PCM composition. Matching letter PCM is reused with checked provenance; all other recordings and cue entries remain unchanged.

Only fixed vocabulary and generic sentences were sent for synthesis. No learner responses, names or private recording were uploaded. This handoff does not claim human listening, browser integration, physical-device testing or publication.

## Weekly magic e audio — 6/11/2026

Twelve entries: `o…e`, `u…e` and `a…e` words plus the special words `because` and `should`. All earlier MP3 files and cue entries are preserved. `wake-up` is only an asset ID: the spoken phrase is **wake up**, and its spelling says **space** between E and U, giving seven timing entries.

| ID | Exact example sentence |
| --- | --- |
| smoke | Smoke comes out of the chimney. |
| home | I go home after school. |
| bone | The dog has a big bone. |
| phone | Mum is talking on the phone. |
| mule | The mule carries a heavy bag. |
| cube | I put an ice cube in my drink. |
| tune | She hums a happy tune. |
| wake-up | I wake up at seven o’clock. |
| came | My friend came to my party. |
| mistake | It is OK to make a mistake. |
| because | I am happy because it is sunny. |
| should | You should brush your teeth. |

Same voice and pacing as 30/10/2026: `en-GB-SoniaNeural` via `edge-tts` 7.3.1, FFmpeg 6.1.1. Pronunciation is word at `-25%`, 0.70 s of PCM silence, sentence at `-35%`, 0.85 s, word again. Spelling uses uppercase letter names at `-10%` with 0.55 s between letters and 1.25 s before the whole word at `-20%`. Segments are decoded to mono 24 kHz s16 PCM, edge-trimmed at -50 dBFS with 240/480 guard frames, and each clip is encoded once as mono 24 kHz / 96 kbps MP3 without metadata. Cues come from the integer sample counts of the assembled PCM. A speech-to-text spot check confirmed the `mule` and `wake-up` pronunciations and the `wake-up` and `should` spellings; no human listening or physical-device testing is claimed. Only fixed vocabulary and generic sentences were sent for synthesis.

## Weekly audio — 13/11/2026

Seven new IDs are added below, with fourteen recordings and seven PCM-derived timing entries. The existing `pine`, `you` and `your` recordings and cues are reused without modification. All 124 preceding MP3s, 62 preceding cue entries and the rest of the application remain unchanged in this audio-only handoff.

| ID | Exact example sentence |
| --- | --- |
| rat | The rat has a long tail. |
| gate | Please close the garden gate. |
| bed | My bed is soft and warm. |
| beads | The beads are on a string. |
| pin | The pin has a round head. |
| socks | I put on my socks. |
| soak | I soak the cloth in water. |

Stock British voice `en-GB-SoniaNeural`, generated with Microsoft's Edge speech service through `edge-tts` 7.3.1 and composed/encoded with FFmpeg 6.1.1. Pronunciation is the word at `-25%`, 0.70 s of PCM silence, the exact sentence at `-35%`, 0.85 s of PCM silence and the same word again. Spelling uses individually synthesized uppercase English letter names at `-10%`, 0.55 s of PCM silence between letters, then 1.25 s of PCM silence before the whole word at `-20%`. No synthesis-only substitutions are used.

Previous source caches were unavailable: all 35 required source segments (14 unique letters and 21 word/sentence segments) were synthesized into private scratch storage, not extracted or re-trimmed from older final recordings. Sources are decoded to mono 24 kHz signed 16-bit PCM, trimmed only outside their first and last samples above -50 dBFS, with 240 leading and 480 trailing guard frames. Internal pauses are retained. Cues use the integer sample counts of the assembled PCM; each final clip is encoded once as mono 24 kHz / 96 kbps MP3 without embedded tags.

All fourteen final worktree files fully decode and pass format, metadata, signal and SHA-256 checks. Independent PCM reconstruction and zero-offset waveform checks verify the segment alignment. FFmpeg `silencedetect` confirms the inserted pronunciation gaps, inter-letter gaps and a covering silent interval for every authored 1.25 s pre-word pause; each final whole word has non-silent signal after its cue. Detected silence also includes quiet speech edges and is not asserted to equal the inserted zero samples exactly.

Twelve recordings decode to the exact authored frame count. The `rat` pronunciation has 37 extra quiet codec-tail frames (peak below -79 dBFS), and the `pin` spelling has 25 (peak below -95 dBFS). Independent decode, zero-shift speech alignment and separate diagnostic encodings with known trailing zeros confirm end-only frame-boundary padding. No frames are missing; neither the delivered PCM nor the cues or MP3s were changed to hide the difference. These two files are explicitly not sample-exact decodes.

Only the fixed vocabulary, English letter names and generic sentences were sent for synthesis. No learner responses or private recordings were uploaded. This asset validation does not claim human listening, browser/device integration or publication; curriculum registration and any older exact-inventory assertions remain the integrator's responsibility.

## Weekly audio — 14/11/2026

Ten new IDs add twenty recordings and ten PCM-derived timing entries. The 138 earlier MP3s and 69 earlier cue entries are preserved. This audio-only addition does not change curriculum data, playback mappings or application code.

| ID | Exact example sentence |
| --- | --- |
| skirt | She wears a blue skirt. |
| bird | The bird is singing in the tree. |
| first | I am first in the line. |
| birthday | Today is my birthday. |
| thirsty | I am thirsty after playing. |
| shirt | My shirt has three buttons. |
| thirteen | There are thirteen stars. |
| dirty | My boots are dirty. |
| said | She said hello to me. |
| one | I have one apple. |

Stock British voice `en-GB-SoniaNeural`, synthesized with the Microsoft Edge speech service through `edge-tts` 7.3.1 and composed with FFmpeg 6.1.1. Pronunciation is the word at `-25%`, 0.70 s of added PCM silence, the exact sentence at `-35%`, 0.85 s of added PCM silence, and the same word again. Spelling uses separate uppercase English letter names at `-10%`, 0.55 s of PCM silence between letters, then 1.25 s of PCM silence before the final whole word at `-20%`. No synthesis-only substitutions are used.

All 44 required source segments (14 unique letters and 30 word/sentence segments) were synthesized freshly, without extracting or re-trimming any earlier final recording. Sources are decoded to mono 24 kHz signed 16-bit PCM and trimmed only outside the first and last samples above -50 dBFS, retaining 240 leading and 480 trailing guard frames. Internal pauses are preserved. Integer sample counts of the actual assembled PCM define the cues. Each final clip is encoded once as mono 24 kHz / 96 kbps MP3 with embedded metadata stripped.

All twenty final files fully decode and pass format, metadata, signal and SHA-256 checks. Independent PCM reconstruction and zero-offset waveform comparisons verify every speech segment. FFmpeg `silencedetect` confirms the pronunciation gaps, inter-letter gaps and a covering silent interval for every authored 1.25 s pre-word pause; all final whole-word segments contain non-silent signal after their cues. Detected silence can include quiet speech edges and is not asserted to equal the inserted zeros exactly.

Eighteen recordings decode to their exact authored frame count. The `dirty` pronunciation has 11 additional quiet codec-tail frames (peak below -84 dBFS); the `one` spelling has 35 (peak below -90 dBFS). Independent WAV decoding and separate diagnostic encodings with known trailing zeros confirm end-only frame-boundary padding. No frames are missing and no speech is shifted. Those two decodes are not claimed to be sample-exact; the delivered PCM, MP3s and cues were not padded or changed to hide the difference.

Only the approved fixed vocabulary, English letter names and generic sentences were sent for synthesis. No learner responses, private names or personal recordings were uploaded. Technical validation does not imply human listening, browser/device integration or publication; curriculum registration and older exact-inventory assertions remain integration dependencies.

## Weekly audio — 21/11/2026

Ten new words add twenty recordings and ten PCM-derived spelling entries. All 158 preceding MP3s and 79 preceding cue entries are preserved. The established directories remain `en-gb-v1/` and `spelling-en-gb-v1/`; the stock voice is still `en-GB-SoniaNeural`. The canonical word **Thursday** retains its capital letter; only its safe asset ID is lowercase. No synthesis-only substitutions are used.

| ID | Exact example sentence |
| --- | --- |
| fur | The cat has soft fur. |
| curly | The girl has curly hair. |
| purple | The grapes are purple. |
| thursday | Thursday comes after Wednesday. |
| hurt | I hurt my foot. |
| turn | Turn left at the corner. |
| church | The church has a tall tower. |
| nurse | The nurse helps people feel better. |
| only | There is only one apple. |
| old | The old tree has a wide trunk. |

The Microsoft Edge speech service was accessed through `edge-tts` 7.3.1; FFmpeg 6.1.1 composes and encodes the clips. Pronunciation is the word at `-25%`, 0.70 s of added PCM silence, the exact sentence at `-35%`, 0.85 s of added PCM silence, then the same word again. Spelling uses individual uppercase English letter names at `-10%`, 0.55 s of real PCM silence between letters, then 1.25 s of real PCM silence before the complete word at `-20%`.

Eleven matching letter segments were reused from the validated 14 November PCM cache after checking exact text, voice, rate, sample format, trimming provenance and source/PCM/WAV hashes. Four missing letters and all thirty word/sentence segments were synthesized into private scratch storage. Shared caches were input-only. New sources are decoded to mono 24 kHz signed 16-bit PCM and trimmed only outside the first and last samples above -50 dBFS, retaining 240 leading and 480 trailing guard frames. Internal pauses remain intact. Integer counts of the actual assembled PCM define every timing entry. Each final clip is encoded once as mono 24 kHz / 96 kbps MP3 with embedded metadata stripped.

All twenty delivered recordings fully decode and pass format, metadata, signal and hash checks. Independent PCM reconstruction and zero-offset waveform comparisons check every speech segment. FFmpeg `silencedetect` verifies the pronunciation and inter-letter gaps and a covering silent interval for every authored 1.25 s pre-word pause; all final whole words contain non-silent signal after their cues. Detected silence includes quiet speech edges and is not asserted to equal the inserted zeros exactly.

Eighteen recordings decode to their exact authored frame count. The `purple` spelling clip has three extra quiet codec-tail frames and the `thursday` spelling clip has twenty-four; both tails peak below -90 dBFS. Independent WAV decoding and diagnostic encodings with known trailing zeros identify end-only padding, not missing samples or shifted speech. These two decodes are not sample-exact. Neither the delivered clips nor their PCM-derived cues were padded or changed to hide the difference.

Only fixed vocabulary, letter names and the approved generic sentences were sent for synthesis. No personal names, learner responses or private recording were uploaded. The ten accompanying SVGs are original shape-only illustrations with Spanish meaning descriptions, no photographs and no visible English-answer labels. Technical media validation and visual SVG review do not imply human listening, browser/device integration or publication. Phonics clips belong to a separate integration task.

## Weekly audio — 27/11/2026

Ten new entries add twenty recordings and ten PCM-derived spelling cue entries. The exact capitalized words and sentences below are the approved source; safe asset IDs remain lowercase. All 178 preceding whole-word/spelling MP3s, both existing source-phonics MP3s and all 89 preceding spelling entries are unchanged. This audio-only addition does not change curriculum registration, playback mappings, illustrations or application code.

| ID | Exact word | Exact example sentence |
| --- | --- | --- |
| party | Party | The party has balloons and a cake. |
| farmer | Farmer | The farmer grows carrots. |
| park | Park | We play in the park. |
| start | Start | We start the race together. |
| shark | Shark | The shark swims in the sea. |
| march | March | March comes after February. |
| markers | Markers | I draw with colourful markers. |
| cards | Cards | We make cards for our friends. |
| father | Father | My father reads me a story. |
| mother | Mother | My mother gives me a hug. |

Stock British voice `en-GB-SoniaNeural` is synthesized with the Microsoft Edge speech service through `edge-tts` 7.3.1, then composed and encoded with FFmpeg 6.1.1. Pronunciation is the exact capitalized word at `-25%`, 0.70 s of inserted PCM silence, the exact sentence at `-35%`, 0.85 s of inserted PCM silence and the same word again. Spelling uses separate uppercase English letter names at `-10%`, 0.55 s of PCM silence between letters, then 1.25 s of PCM silence before the complete word at `-20%`. No synthesis-only substitutions are used. These are whole-word pronunciation and letter-name spelling recordings, not classroom-source phonics.

Eleven matching letter-name segments were copied from the validated 14 November PCM cache after checking exact text, voice, rate, sample format, trimming provenance and source/PCM/WAV hashes. Three missing letters (C, M and P) and all thirty word/sentence segments were synthesized into isolated scratch storage. Shared caches were input-only. Sources are decoded to mono 24 kHz signed 16-bit PCM and trimmed only outside their first and last samples above -50 dBFS, retaining 240 leading and 480 trailing guard frames. Internal pauses remain intact. Integer frame counts of the actual assembled PCM define every cue. Each final clip is encoded once as mono 24 kHz / 96 kbps MP3 with embedded metadata stripped.

All twenty final recordings fully decode and pass format, metadata, signal and SHA-256 checks. All twenty decodes have the exact authored PCM frame count; no codec-length exception is needed. Independent reconstruction verifies the exact source sequence and inserted gaps, and zero-offset waveform comparisons check every speech segment. FFmpeg `silencedetect` measures the pronunciation and inter-letter gaps and a silent interval covering every authored 1.25 s pre-word pause within 10 ms codec tolerance. Every final whole-word segment contains non-silent signal after its cue. Detected intervals also include quiet speech edges; their duration is not asserted to equal the inserted zeros exactly.

Only the approved fixed vocabulary, English letter names and generic sentences were sent for synthesis; no personal names, learner responses or private recordings were uploaded. Technical checks establish playable assets, source provenance and measured silence, not human listening, browser/device integration or publication. Curriculum registration and existing exact-inventory tests remain the integrator's responsibility.

## Weekly audio — 08/12/2026

Eleven new IDs add twenty-two recordings and eleven PCM-derived spelling cue entries. The exact ordered new words and example sentences below are the approved source. The existing **only** recordings and cues are reused without regeneration; all 198 preceding whole-word/spelling MP3s, both source-phonics MP3s and all 99 preceding spelling entries remain unchanged. **Sunday** retains its capital letter while its asset ID is lowercase. This audio-only addition does not change curriculum registration, playback mappings, illustrations or application code.

| ID | Exact word | Exact example sentence |
| --- | --- | --- |
| tail | tail | The dog wags its tail. |
| tray | tray | The cups are on the tray. |
| scales | scales | The scales show how much the apples weigh. |
| chain | chain | The bike has a metal chain. |
| clay | clay | I make a pot with clay. |
| space | space | The rocket flies into space. |
| waist | waist | The belt goes around my waist. |
| hay | hay | The horse eats hay. |
| skateboard | skateboard | I ride my skateboard in the park. |
| sunday | Sunday | Sunday comes after Saturday. |
| once | once | I knocked on the door once. |

Stock British voice `en-GB-SoniaNeural` is synthesized with the Microsoft Edge speech service through `edge-tts` 7.4.2, then composed and encoded with FFmpeg 6.1.1. Pronunciation is the exact word at `-25%`, 0.70 s of inserted PCM silence, the exact sentence at `-35%`, 0.85 s of inserted PCM silence and the same word again. Spelling uses separate uppercase English letter names at `-10%`, 0.55 s of PCM silence between letters, then 1.25 s of PCM silence before the complete word at `-20%`. No synthesis-only substitutions are used. These are whole-word pronunciation and letter-name spelling recordings, not classroom-source phonics.

Thirteen matching letter-name segments were copied from the validated 14 November PCM cache after checking exact text, voice, rate, sample format, trimming provenance and source/PCM/WAV hashes. Five missing letters (C, L, P, U and W) and all thirty-three word/sentence segments were synthesized into isolated scratch storage. Shared caches were input-only. Sources are decoded to mono 24 kHz signed 16-bit PCM and trimmed only outside their first and last samples above -50 dBFS, retaining 240 leading and 480 trailing guard frames. Internal pauses remain intact. Integer frame counts of the actual assembled PCM define every cue. Each final clip is encoded once as mono 24 kHz / 96 kbps MP3 with embedded metadata stripped.

All twenty-two final recordings fully decode and pass format, metadata, signal and SHA-256 checks. All twenty-two decodes have the exact authored PCM frame count; no codec-length exception is needed. Independent reconstruction verifies the requested word/sentence/word and letter/final-word sequences and exact inserted gaps. Zero-offset waveform comparisons check every speech segment. FFmpeg `silencedetect` measures the pronunciation and inter-letter gaps and a silent interval covering every authored 1.25 s pre-word pause within 10 ms codec tolerance. Every final whole-word segment contains non-silent signal after its cue. Detected intervals also include quiet speech edges; their duration is not asserted to equal the inserted zeros exactly.

Only the approved fixed vocabulary, English letter names and generic sentences were sent for synthesis; no personal names, learner responses or private recordings were uploaded. Technical checks establish playable assets, source provenance and measured silence, not human listening, browser/device integration or publication. Curriculum registration and existing exact-inventory tests remain the integrator's responsibility.
