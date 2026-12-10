import soundUrl from './assets/sounds/MKT_deep_bell_3.wav';

let soundBuffer = null;
let loading = null;

export function prepareRewardSound(ctx) {
  if (soundBuffer) {
    return Promise.resolve(soundBuffer);
  }

  if (!loading) {
    loading = fetch(soundUrl)
      .then(response => {
        if (!response.ok) {
          throw new Error('SOUND_LOAD_FAILED');
        }
        return response.arrayBuffer();
      })
      .then(data => ctx.decodeAudioData(data))
      .then(buffer => {
        soundBuffer = buffer;
        return buffer;
      })
      .finally(() => {
        loading = null;
      });
  }

  return loading;
}

export async function playRewardSound(ctx, isEnabled = () => true) {
  if (!ctx || ctx.state !== 'running' || !isEnabled()) return;

  try {
    const buffer = await prepareRewardSound(ctx);

    if (ctx.state !== 'running' || !isEnabled()) return;

    const source = ctx.createBufferSource();
    const gain = ctx.createGain();

    source.buffer = buffer;
    gain.gain.value = 0.65;

    source.connect(gain);
    gain.connect(ctx.destination);

    source.onended = () => {
      source.disconnect();
      gain.disconnect();
    };

    source.start(0);
  } catch (error) {
    console.warn('REWARD_SOUND_ERROR', error);
  }
}
