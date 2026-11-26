import { registerProvider } from "./aggregator";
import { audiusProvider } from "./audius";
import { jamendoProvider } from "./jamendo";
import { internetArchiveProvider } from "./internetArchive";
import { ccMixterProvider } from "./ccMixter";
import { openverseProvider } from "./openverse";

registerProvider(audiusProvider);
registerProvider(jamendoProvider);
registerProvider(internetArchiveProvider);
registerProvider(ccMixterProvider);
registerProvider(openverseProvider);

export * from "./aggregator";
export * from "./MusicProvider";
