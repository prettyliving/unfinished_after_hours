/* ============================================================
   Unfinished, After Hours — audio-catalog.js
   All ambient soundscapes, organized by emotional category.
   Sounds marked  free: true  are playable on the free tier.
   ============================================================ */

const AUDIO_CATALOG = {
  rain: {
    label: 'Rain',
    icon: '🌧',
    tagline: 'The one that always works.',
    sounds: [
      { id: 'light-rain',       label: 'Light Window Rain',  desc: 'Soft rain on glass — barely there, just enough',           file: 'audios/rain/Light window rain.mp3',                                          free: true },
      { id: 'soft-rain',        label: 'Soft Rain',          desc: 'Minimal and clean, like it just started',                  file: 'audios/rain/soft-rain.wav',                                                  free: true },
      { id: 'soft-rain-gutter', label: 'Rain & Gutter',      desc: 'Gentle residential night rain with gutter rhythm',         file: 'audios/rain/soft-rain-and-gutter.wav' },
      { id: 'garden-rain',      label: 'Garden Drain',       desc: 'Backyard rain with a slow downpipe drip',                  file: 'audios/rain/downpipe-garden-rain.mp3' },
      { id: 'rain-leaves',      label: 'Rain on Leaves',     desc: 'Soft uneven drops on a campground canopy',                 file: 'audios/rain/rain leaves soft splatty campground.flac' },
      { id: 'car-rain',         label: 'Car Roof Rain',      desc: 'Enclosed, rhythmic, surprisingly calming',                 file: 'audios/rain/Rain on car roof.mp3' },
      { id: 'tent-rain',        label: 'Tent at Night',      desc: "Rain on canvas — you're warm inside",                     file: 'audios/rain/Raining tent camping.wav' },
      { id: 'heavy-city-rain',  label: 'Heavy City Rain',    desc: 'Thick urban downpour through a window',                   file: 'audios/rain/Heavy city rain.mp3' },
      { id: 'distant-thunder',  label: 'Distant Thunder',    desc: 'Just far enough away to feel safe',                       file: 'audios/rain/Thunderstorm far away.mp3' },
      { id: 'summer-storm',     label: 'Summer Storm',       desc: 'Warm rain, full sky, thunder still miles out',             file: 'audios/rain/Summer storm.mp3' },
      { id: 'summer-rainstorm', label: 'Summer Rainstorm',   desc: 'Full and close with rolling thunder',                     file: 'audios/rain/summer-rainstorm-with-thunder.wav' },
    ]
  },

  nature: {
    label: 'Nature',
    icon: '🌿',
    tagline: 'Cinematic and imperfect — not spa sounds.',
    sounds: [
      { id: 'greenhouse',     label: 'Greenhouse',           desc: 'Soft drip, humid air, things slowly growing',            file: 'audios/nature/greenhouse watering.mp3' },
      { id: 'creek-dusk',     label: 'Creek at Dusk',        desc: 'Water, insects, rocks — state park in summer',           file: 'audios/nature/deer-creek-with-cicadas-birds-rocks-state-park.wav' },
      { id: 'cicadas',        label: 'Cicadas',              desc: 'Summer evening, deeply familiar',                        file: 'audios/nature/cicadas.wav' },
      { id: 'bird-walk',      label: 'Walking Through Birds', desc: 'Dusk path, unhurried — birds not performing',           file: 'audios/nature/bird sounds with walking.wav' },
      { id: 'ocean-coast',    label: 'Ocean Coast',          desc: 'Steady shore under a grey sky',                         file: 'audios/nature/ocean_coast.wav',                                              free: true },
      { id: 'mediterranean',  label: 'Mediterranean Coast',  desc: 'Warm slow waves, the kind you sit with',                file: 'audios/nature/ocean crete.wav' },
      { id: 'mountain-wind',  label: 'Mountain Wind',        desc: 'High altitude, open sky, birds carried by it',          file: 'audios/nature/Rocky mountain wind & birds.mp3' },
      { id: 'frozen-lake',    label: 'Frozen Lake',          desc: 'Winter quiet with ice sounds underneath',               file: 'audios/nature/sweden frozen lake.wav' },
    ]
  },

  cafe: {
    label: 'Café',
    icon: '☕',
    tagline: "Alone, but not isolated.",
    sounds: [
      { id: 'library',  label: 'Library Quiet',    desc: 'The specific hush of a place built for thinking',        file: 'audios/cafe/Libary.wav',            free: true },
      { id: 'typing',   label: 'Someone Typing',   desc: 'The sound of someone nearby, also working',              file: 'audios/cafe/Keyboard.wav' },
      { id: 'cups',     label: 'Cups & Clinking',  desc: 'Background café presence without the music',             file: 'audios/cafe/Cups clicking .wav' },
      { id: 'pages',    label: 'Turning Pages',    desc: "You're not the only one in this room",                   file: 'audios/cafe/turning pages.wav' },
      { id: 'tea',      label: 'Tea Pouring',      desc: 'A small ritual, done slowly',                            file: 'audios/cafe/tea pouring.wav' },
    ]
  },

  '2am': {
    label: '2AM',
    icon: '🌙',
    tagline: 'Very specific emotional environments.',
    sounds: [
      { id: 'distant-train', label: 'Distant Train',     desc: '2am, somewhere you could be going',                   file: 'audios/2am/train-horn-distant.flac' },
      { id: 'city-night',    label: 'City at Night',     desc: 'Life still moving, somewhere else',                   file: 'audios/2am/tourists distant vehicles horn cycle luggage drag footsteps.wav', free: true },
      { id: 'window-crack',  label: 'Wind at the Glass', desc: "You're sealed in. It's out there.",                   file: 'audios/2am/wind howling thru window crack.mp3' },
      { id: 'boiler',        label: 'The Boiler',        desc: "Building hum — you're not the only one awake",        file: 'audios/2am/water heater boiler running.wav' },
    ]
  },

  grounding: {
    label: 'Grounding',
    icon: '◎',
    tagline: 'For when the nervous system needs a floor.',
    sounds: [
      { id: 'heartbeat-80', label: 'Heartbeat',       desc: 'Something to sync to — 80 bpm',  file: 'audios/grounding/heartbeat-80bpm.wav' },
      { id: 'heartbeat-61', label: 'Slow Heartbeat',  desc: 'Resting pace — come back here',  file: 'audios/grounding/heartbeats-61.wav',  free: true },
    ]
  },

  seasonal: {
    label: 'Seasonal',
    icon: '🍂',
    tagline: 'People romanticize seasons. These live in that.',
    sounds: [
      { id: 'summer-courts', label: 'Summer Twilight', desc: 'Distant basketball courts at dusk — a whole childhood', file: 'audios/seasonal/campus-basketball-courts-at-twilight.wav' },
      { id: 'autumn-walk',   label: 'Autumn Walk',     desc: 'Leaves underfoot, wind through them',                  file: 'audios/seasonal/slow-walk-in-leaves-with-wind.m4a' },
      { id: 'fireplace',     label: 'Fireplace',       desc: 'The only light you need tonight',                      file: 'audios/seasonal/fireplace.wav',                                              free: true },
    ]
  }
};
