var APP_DATA = {
  "scenes": [
    {
      "id": "0-foyer",
      "name": "FOYER",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.0234802686002133
      },
      "linkHotspots": [
        {
          "yaw": -0.32961647271490335,
          "pitch": 0.1336531712888469,
          "rotation": 6.283185307179586,
          "target": "1-tv-unit"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-tv-unit",
      "name": "TV UNIT",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.0017277977011573853,
        "pitch": -0.019046501127931492,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 0.36781718293186394,
          "pitch": -0.06451626301695512,
          "rotation": 4.71238898038469,
          "target": "0-foyer"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "ASLAM",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
