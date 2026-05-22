/* ============================================================
   Unfinished, After Hours — audio-catalog.js
   All ambient soundscapes, organized by emotional category.
   ============================================================ */

const AUDIO_CATALOG = {
  rain: {
    label: 'Rain',
    icon: '🌧',
    tagline: 'The one that always works.',
    sounds: [
      { id: 'light-rain',       label: 'Light Window Rain',  desc: 'Soft rain on glass — barely there, just enough',           file: 'audio/rain/Light window rain.mp3' },
      { id: 'soft-rain',        label: 'Soft Rain',          desc: 'Minimal and clean, like it just started',                  file: 'audio/rain/soft-rain.wav' },
      { id: 'soft-rain-gutter', label: 'Rain & Gutter',      desc: 'Gentle residential night rain with gutter rhythm',         file: 'audio/rain/soft-rain-and-gutter.wav' },
      { id: 'garden-rain',      label: 'Garden Drain',       desc: 'Backyard rain with a slow downpipe drip',                  file: 'audio/rain/downpipe-garden-rain.mp3' },
      { id: 'rain-leaves',      label: 'Rain on Leaves',     desc: 'Soft uneven drops on a campground canopy',                 file: 'audio/rain/rain leaves soft splatty campground.flac' },
      { id: 'car-rain',         label: 'Car Roof Rain',      desc: 'Enclosed, rhythmic, surprisingly calming',                 file: 'audio/rain/Rain on car roof.mp3' },
      { id: 'tent-rain',        label: 'Tent at Night',      desc: "Rain on canvas — you're warm inside",                     file: 'audio/rain/Raining tent camping.wav' },
      { id: 'heavy-city-rain',  label: 'Heavy City Rain',    desc: 'Thick urban downpour through a window',                   file: 'audio/rain/Heavy city rain.mp3' },
      { id: 'distant-thunder',  label: 'Distant Thunder',    desc: 'Just far enough away to feel safe',                       file: 'audio/rain/Thunderstorm far away.mp3' },
      { id: 'summer-storm',     label: 'Summer Storm',       desc: 'Warm rain, full sky, thunder still miles out',             file: 'audio/rain/Summer storm.mp3' },
      { id: 'summer-rainstorm', label: 'Summer Rainstorm',   desc: 'Full and close with rolling thunder',                     file: 'audio/rain/summer-rainstorm-with-thunder.wav' },
    ]
  },

  nature: {
    label: 'Nature',
    icon: '🌿',
    tagline: 'Cinematic and imperfect — not spa sounds.',
    sounds: [
      { id: 'greenhouse',     label: 'Greenhouse',           desc: 'Soft drip, humid air, things slowly growing',            file: 'audio/nature/greenhouse watering.mp3' },
      { id: 'creek-dusk',     label: 'Creek at Dusk',        desc: 'Water, insects, rocks — state park in summer',           file: 'audio/nature/deer-creek-with-cicadas-birds-rocks-state-park.wav' },
      { id: 'cicadas',        label: 'Cicadas',              desc: 'Summer evening, deeply familiar',                        file: 'audio/nature/cicadas.wav' },
      { id: 'bird-walk',      label: 'Walking Through Birds','desc': 'Dusk path, unhurried — birds not performing',          file: 'audio/nature/bird sounds with walking.wav' },
      { id: 'ocean-coast',    label: 'Ocean Coast',          desc: 'Steady shore under a grey sky',                         file: 'audio/nature/ocean_coast.wav' },
      { id: 'mediterranean',  label: 'Mediterranean Coast',  desc: 'Warm slow waves, the kind you sit with',                file: 'audio/nature/ocean crete.wav' },
      { id: 'mountain-wind',  label: 'Mountain Wind',        desc: 'High altitude, open sky, birds carried by it',          file: 'audio/nature/Rocky mountain wind & birds.mp3' },
      { id: 'frozen-lake',    label: 'Frozen Lake',          desc: 'Winter quiet with ice sounds underneath',               file: 'audio/nature/sweden frozen lake.wav' },
    ]
  },

  cafe: {
    label: 'Café',
    icon: '☕',
    tagline: "Alone, but not isolated.",
    sounds: [
      { id: 'library',  label: 'Library Quiet',    desc: 'The specific hush of a place built for thinking',        file: 'audio/cafe/Libary.wav' },
      { id: 'typing',   label: 'Someone Typing',   desc: 'The sound of someone nearby, also working',              file: 'audio/cafe/Keyboard.wav' },
      { id: 'cups',     label: 'Cups & Clinking',  desc: 'Background café presence without the music',             file: 'audio/cafe/Cups clicking .wav' },
      { id: 'pages',    label: 'Turning Pages',    desc: "You're not the only one in this room",                   file: 'audio/cafe/turning pages.wav' },
      { id: 'tea',      label: 'Tea Pouring',      desc: 'A small ritual, done slowly',                            file: 'audio/cafe/tea pouring.wav' },
    ]
  },

  '2am': {
    label: '2AM',
    icon: '🌙',
    tagline: 'Very specific emotional environments.',
    sounds: [
      { id: 'distant-train', label: 'Distant Train',     desc: '2am, somewhere you could be going',                   file: 'audio/2am/train-horn-distant.flac' },
      { id: 'city-night',    label: 'City at Night',     desc: 'Life still moving, somewhere else',                   file: 'audio/2am/tourists distant vehicles horn cycle luggage drag footsteps.wav' },
      { id: 'window-crack',  label: 'Wind at the Glass', desc: "You're sealed in. It's out there.",                   file: 'audio/2am/wind howling thru window crack.mp3' },
      { id: 'boiler',        label: 'The Boiler',        desc: "Building hum — you're not the only one awake",        file: 'audio/2am/water heater boiler running.wav' },
    ]
  },

  grounding: {
    label: 'Grounding',
    icon: '◎',
    tagline: 'For when the nervous system needs a floor.',
    sounds: [
      { id: 'heartbeat-80', label: 'Heartbeat',       desc: 'Something to sync to — 80 bpm',  file: 'audio/grounding/heartbeat-80bpm.wav' },
      { id: 'heartbeat-61', label: 'Slow Heartbeat',  desc: 'Resting pace — come back here',  file: 'audio/grounding/heartbeats-61.wav' },
    ]
  },

  seasonal: {
    label: 'Seasonal',
    icon: '🍂',
    tagline: 'People romanticize seasons. These live in that.',
    sounds: [
      { id: 'summer-courts', label: 'Summer Twilight', desc: 'Distant basketball courts at dusk — a whole childhood', file: 'audio/seasonal/campus-basketball-courts-at-twilight.wav' },
      { id: 'autumn-walk',   label: 'Autumn Walk',     desc: 'Leaves underfoot, wind through them',                  file: 'audio/seasonal/slow-walk-in-leaves-with-wind.m4a' },
      { id: 'fireplace',     label: 'Fireplace',       desc: 'The only light you need tonight',                      file: 'audio/seasonal/fireplace.wav' },
    ]
  }
};
