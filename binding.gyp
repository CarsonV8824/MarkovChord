{
  "targets": [
    {
      "target_name": "addon",
      "sources": ["cpp/addon.cpp", "cpp/lib.cpp"],
      "include_dirs": [
        "<!@(node -p \"require('node-addon-api').include\")"
      ],
      "defines": ["NAPI_DISABLE_CPP_EXCEPTIONS"]
    }
  ]
}