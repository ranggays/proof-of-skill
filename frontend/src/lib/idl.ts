export const IDL = {
  "address": "B2U2EV5SixDUPVXP37vYKV4HobHMjtA8LQsLxJCmQAJW",
  "metadata": {
    "name": "backend",
    "version": "0.1.0",
    "spec": "0.1.0",
    "description": "Created with Anchor"
  },
  "instructions": [
    {
      "name": "add_mentor",
      "discriminator": [
        246,
        91,
        90,
        224,
        82,
        235,
        65,
        66
      ],
      "accounts": [
        {
          "name": "mentor_profile",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  109,
                  101,
                  110,
                  116,
                  111,
                  114
                ]
              },
              {
                "kind": "arg",
                "path": "mentor_wallet"
              }
            ]
          }
        },
        {
          "name": "config",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "admin",
          "writable": true,
          "signer": true,
          "relations": [
            "config"
          ]
        },
        {
          "name": "system_program",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "mentor_wallet",
          "type": "pubkey"
        },
        {
          "name": "skill",
          "type": "string"
        }
      ]
    },
    {
      "name": "create_user_profile",
      "discriminator": [
        9,
        214,
        142,
        184,
        153,
        65,
        50,
        174
      ],
      "accounts": [
        {
          "name": "user_profile",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  114,
                  111,
                  102,
                  105,
                  108,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "user"
              }
            ]
          }
        },
        {
          "name": "user",
          "writable": true,
          "signer": true
        },
        {
          "name": "system_program",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "username",
          "type": "string"
        },
        {
          "name": "bio",
          "type": "string"
        }
      ]
    },
    {
      "name": "initialize_config",
      "discriminator": [
        208,
        127,
        21,
        1,
        194,
        190,
        196,
        70
      ],
      "accounts": [
        {
          "name": "config",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "admin",
          "writable": true,
          "signer": true
        },
        {
          "name": "system_program",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "verify_learning",
      "discriminator": [
        205,
        77,
        64,
        176,
        185,
        78,
        233,
        120
      ],
      "accounts": [
        {
          "name": "learning_record",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  114,
                  101,
                  99,
                  111,
                  114,
                  100
                ]
              },
              {
                "kind": "account",
                "path": "user"
              },
              {
                "kind": "arg",
                "path": "skill_name"
              }
            ]
          }
        },
        {
          "name": "user"
        },
        {
          "name": "mentor_profile",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  109,
                  101,
                  110,
                  116,
                  111,
                  114
                ]
              },
              {
                "kind": "account",
                "path": "mentor"
              }
            ]
          }
        },
        {
          "name": "mentor",
          "writable": true,
          "signer": true
        },
        {
          "name": "system_program",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "skill_name",
          "type": "string"
        },
        {
          "name": "submission_id",
          "type": "string"
        },
        {
          "name": "proof_hash",
          "type": "string"
        }
      ]
    }
  ],
  "accounts": [
    {
      "name": "GlobalConfig",
      "discriminator": [
        149,
        8,
        156,
        202,
        160,
        252,
        176,
        217
      ]
    },
    {
      "name": "LearningRecord",
      "discriminator": [
        165,
        249,
        35,
        40,
        206,
        141,
        88,
        145
      ]
    },
    {
      "name": "Mentor",
      "discriminator": [
        255,
        202,
        165,
        112,
        48,
        104,
        209,
        140
      ]
    },
    {
      "name": "UserProfile",
      "discriminator": [
        32,
        37,
        119,
        205,
        179,
        180,
        13,
        194
      ]
    }
  ],
  "errors": [
    {
      "code": 6000,
      "name": "MentorSkillMismatch",
      "msg": "Mentor skill must match with the skill in record"
    },
    {
      "code": 6001,
      "name": "DuplicateSubmission",
      "msg": "Duplicate submission ID for the same skill"
    }
  ],
  "types": [
    {
      "name": "GlobalConfig",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "admin",
            "type": "pubkey"
          }
        ]
      }
    },
    {
      "name": "LearningRecord",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "user",
            "type": "pubkey"
          },
          {
            "name": "skill",
            "type": "string"
          },
          {
            "name": "level",
            "type": "u8"
          },
          {
            "name": "last_submission_id",
            "type": "string"
          },
          {
            "name": "proof_hash",
            "type": "string"
          },
          {
            "name": "verifier",
            "type": "pubkey"
          },
          {
            "name": "updated_at",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "Mentor",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "mentor_wallet",
            "type": "pubkey"
          },
          {
            "name": "skill",
            "type": "string"
          }
        ]
      }
    },
    {
      "name": "UserProfile",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "user",
            "type": "pubkey"
          },
          {
            "name": "username",
            "type": "string"
          },
          {
            "name": "bio",
            "type": "string"
          },
          {
            "name": "created_at",
            "type": "i64"
          }
        ]
      }
    }
  ]
} as const;

export type Backend = typeof IDL;