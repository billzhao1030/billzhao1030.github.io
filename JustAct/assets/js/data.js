window.PAGE_DATA = {
 "featured": [
  {
   "id": "agent-1209-robodojo-generalization-444",
   "title": "Arrange the largest number",
   "note": "The model reads the digits off the head picture, works out 98531 and lays the cards on the pads in that order, each upright.",
   "task": "arrange_largest_number",
   "instruction": "Arrange the numbers from left to right to form the largest possible number, and place them on the pad.",
   "layout": 44,
   "seconds": 75.2,
   "asks": [
    {
     "n": 0,
     "kind": "first",
     "t": 6.4,
     "reasoning": "Largest number is 98531: 9 on pad1, 8 on pad2, 5 on pad3, 3 on pad4, 1 on pad5; all pads are in the both-hands zone, digits placed upright with heads pointing away.",
     "calls": [
      {
       "call": "take",
       "thing": 3
      },
      {
       "call": "put",
       "thing": 3,
       "onto": 5,
       "facing": {
        "head at": [
         354.0,
         266.0
        ],
        "to": "away"
       }
      },
      {
       "call": "take",
       "thing": 4
      },
      {
       "call": "put",
       "thing": 4,
       "onto": 6,
       "facing": {
        "head at": [
         473.0,
         221.0
        ],
        "to": "away"
       }
      },
      {
       "call": "take",
       "thing": 1
      },
      {
       "call": "put",
       "thing": 1,
       "onto": 7,
       "facing": {
        "head at": [
         138.0,
         244.0
        ],
        "to": "away"
       }
      },
      {
       "call": "take",
       "thing": 10
      },
      {
       "call": "put",
       "thing": 10,
       "onto": 8,
       "facing": {
        "head at": [
         480.0,
         286.0
        ],
        "to": "away"
       }
      },
      {
       "call": "take",
       "thing": 2
      },
      {
       "call": "put",
       "thing": 2,
       "onto": 9,
       "facing": {
        "head at": [
         264.0,
         281.0
        ],
        "to": "away"
       }
      },
      {
       "call": "done"
      }
     ],
     "image": true,
     "told": [],
     "wrong": []
    },
    {
     "n": 1,
     "kind": "not made",
     "t": 18.8,
     "reasoning": "Largest number is 98531, with 9 on pad 1 (thing 5). The right hand can't put the 9 there because the left hand blocks it, so I set the 9 down in the both-hands zone, upright with its top away, for a hand swap.",
     "calls": [
      {
       "call": "put",
       "thing": 3,
       "at": [
        300.0,
        320.0
       ],
       "facing": {
        "head at": [
         354.0,
         266.0
        ],
        "to": "away"
       }
      }
     ],
     "image": true,
     "told": [
      "{\"call\": \"put\", \"thing\": 3, \"onto\": 5, \"facing\": {\"head at\": [354.0, 266.0], \"to\": \"away\"}} came to 'no way': the right hand holds thing 3 and reaches that place, but the left hand is in its way; thing 3 is still in the right hand"
     ],
     "wrong": []
    },
    {
     "n": 2,
     "kind": "next",
     "t": 23.8,
     "reasoning": "The largest number is 98531, so 9, 8, 5, 3, 1 go on pads 1 to 5 (things 5 to 9), each upright with its head pointing away.",
     "calls": [
      {
       "call": "take",
       "thing": 3
      },
      {
       "call": "put",
       "thing": 3,
       "onto": 5,
       "facing": {
        "head at": [
         300.0,
         310.0
        ],
        "to": "away"
       }
      },
      {
       "call": "take",
       "thing": 4
      },
      {
       "call": "put",
       "thing": 4,
       "onto": 6,
       "facing": {
        "head at": [
         473.0,
         221.0
        ],
        "to": "away"
       }
      },
      {
       "call": "take",
       "thing": 1
      },
      {
       "call": "put",
       "thing": 1,
       "onto": 7,
       "facing": {
        "head at": [
         138.0,
         244.0
        ],
        "to": "away"
       }
      },
      {
       "call": "take",
       "thing": 10
      },
      {
       "call": "put",
       "thing": 10,
       "onto": 8,
       "facing": {
        "head at": [
         480.0,
         286.0
        ],
        "to": "away"
       }
      },
      {
       "call": "take",
       "thing": 2
      },
      {
       "call": "put",
       "thing": 2,
       "onto": 9,
       "facing": {
        "head at": [
         264.0,
         281.0
        ],
        "to": "away"
       }
      },
      {
       "call": "done"
      }
     ],
     "image": true,
     "told": [],
     "wrong": []
    }
   ],
   "calls": [
    {
     "call": {
      "call": "take",
      "thing": 3
     },
     "t0": 6.4,
     "t1": 11.0,
     "ok": true,
     "why": "taken",
     "ask": 0,
     "of_ask": 0
    },
    {
     "call": {
      "call": "put",
      "thing": 3,
      "onto": 5,
      "facing": {
       "head at": [
        354.0,
        266.0
       ],
       "to": "away"
      }
     },
     "t0": 11.0,
     "t1": 18.8,
     "ok": false,
     "why": "no way",
     "ask": 0,
     "of_ask": 1
    },
    {
     "call": {
      "call": "put",
      "thing": 3,
      "at": [
       300.0,
       320.0
      ],
      "facing": {
       "head at": [
        354.0,
        266.0
       ],
       "to": "away"
      }
     },
     "t0": 18.8,
     "t1": 23.8,
     "ok": true,
     "why": "put",
     "ask": 1,
     "of_ask": 0
    },
    {
     "call": {
      "call": "take",
      "thing": 3
     },
     "t0": 23.8,
     "t1": 27.8,
     "ok": true,
     "why": "taken",
     "ask": 2,
     "of_ask": 0
    },
    {
     "call": {
      "call": "put",
      "thing": 3,
      "onto": 5,
      "facing": {
       "head at": [
        300.0,
        310.0
       ],
       "to": "away"
      }
     },
     "t0": 27.8,
     "t1": 32.8,
     "ok": true,
     "why": "put",
     "ask": 2,
     "of_ask": 1
    },
    {
     "call": {
      "call": "take",
      "thing": 4
     },
     "t0": 32.8,
     "t1": 37.8,
     "ok": true,
     "why": "taken",
     "ask": 2,
     "of_ask": 2
    },
    {
     "call": {
      "call": "put",
      "thing": 4,
      "onto": 6,
      "facing": {
       "head at": [
        473.0,
        221.0
       ],
       "to": "away"
      }
     },
     "t0": 37.8,
     "t1": 43.6,
     "ok": true,
     "why": "put",
     "ask": 2,
     "of_ask": 3
    },
    {
     "call": {
      "call": "take",
      "thing": 1
     },
     "t0": 43.6,
     "t1": 48.4,
     "ok": true,
     "why": "taken",
     "ask": 2,
     "of_ask": 4
    },
    {
     "call": {
      "call": "put",
      "thing": 1,
      "onto": 7,
      "facing": {
       "head at": [
        138.0,
        244.0
       ],
       "to": "away"
      }
     },
     "t0": 48.4,
     "t1": 53.8,
     "ok": true,
     "why": "put",
     "ask": 2,
     "of_ask": 5
    },
    {
     "call": {
      "call": "take",
      "thing": 10
     },
     "t0": 53.8,
     "t1": 59.6,
     "ok": true,
     "why": "taken",
     "ask": 2,
     "of_ask": 6
    },
    {
     "call": {
      "call": "put",
      "thing": 10,
      "onto": 8,
      "facing": {
       "head at": [
        480.0,
        286.0
       ],
       "to": "away"
      }
     },
     "t0": 59.6,
     "t1": 65.6,
     "ok": true,
     "why": "put",
     "ask": 2,
     "of_ask": 7
    },
    {
     "call": {
      "call": "take",
      "thing": 2
     },
     "t0": 65.6,
     "t1": 70.0,
     "ok": true,
     "why": "taken",
     "ask": 2,
     "of_ask": 8
    },
    {
     "call": {
      "call": "put",
      "thing": 2,
      "onto": 9,
      "facing": {
       "head at": [
        264.0,
        281.0
       ],
       "to": "away"
      }
     },
     "t0": 70.0,
     "t1": 75.2,
     "ok": true,
     "why": "put",
     "ask": 2,
     "of_ask": 9
    }
   ]
  },
  {
   "id": "agent-1209-robodojo-open-144",
   "title": "Solve the equation",
   "note": "The model reads the equation on the table and puts the card with the answer in the blank.",
   "task": "solve_equation",
   "instruction": "Complete the equation by selecting the correct missing number or operator and placing it on the pad, then reset the robot arm.",
   "layout": 44,
   "seconds": 10.2,
   "asks": [
    {
     "n": 0,
     "kind": "first",
     "t": 0.0,
     "reasoning": "The equation is a ÷ _ = c with the empty pad between the ÷ and = pieces. The yellow digit 2 is the only named candidate, so I place it on the empty pad (thing 2). I could not read the neighbouring digits, so this is a guess.",
     "calls": [
      {
       "call": "take",
       "thing": 1
      },
      {
       "call": "put",
       "thing": 1,
       "onto": 2
      },
      {
       "call": "done"
      }
     ],
     "image": true,
     "told": [],
     "wrong": []
    }
   ],
   "calls": [
    {
     "call": {
      "call": "take",
      "thing": 1
     },
     "t0": 0.0,
     "t1": 4.8,
     "ok": true,
     "why": "taken",
     "ask": 0,
     "of_ask": 0
    },
    {
     "call": {
      "call": "put",
      "thing": 1,
      "onto": 2
     },
     "t0": 4.8,
     "t1": 10.2,
     "ok": true,
     "why": "put",
     "ask": 0,
     "of_ask": 1
    }
   ]
  },
  {
   "id": "agent-1209-robodojo-generalization-594",
   "title": "Stack the blocks",
   "note": "Three blocks, stacked in the order asked: each taken and set on the one below.",
   "task": "stack_blocks",
   "instruction": "Stack the three blocks with different textures.",
   "layout": 44,
   "seconds": 29.2,
   "asks": [
    {
     "n": 0,
     "kind": "first",
     "t": 0.0,
     "reasoning": "Build the stack in the middle 'both hands' zone, away from the rest spots: block 1 as base, block 2 on it, block 3 on top, then finish.",
     "calls": [
      {
       "call": "take",
       "thing": 1
      },
      {
       "call": "put",
       "thing": 1,
       "at": [
        320.0,
        300.0
       ]
      },
      {
       "call": "take",
       "thing": 2
      },
      {
       "call": "put",
       "thing": 2,
       "onto": 1
      },
      {
       "call": "take",
       "thing": 3
      },
      {
       "call": "put",
       "thing": 3,
       "onto": 2
      },
      {
       "call": "rest"
      },
      {
       "call": "done"
      }
     ],
     "image": true,
     "told": [],
     "wrong": []
    }
   ],
   "calls": [
    {
     "call": {
      "call": "take",
      "thing": 1
     },
     "t0": 0.0,
     "t1": 5.2,
     "ok": true,
     "why": "taken",
     "ask": 0,
     "of_ask": 0
    },
    {
     "call": {
      "call": "put",
      "thing": 1,
      "at": [
       320.0,
       300.0
      ]
     },
     "t0": 5.2,
     "t1": 10.4,
     "ok": true,
     "why": "put",
     "ask": 0,
     "of_ask": 1
    },
    {
     "call": {
      "call": "take",
      "thing": 2
     },
     "t0": 10.4,
     "t1": 15.2,
     "ok": true,
     "why": "taken",
     "ask": 0,
     "of_ask": 2
    },
    {
     "call": {
      "call": "put",
      "thing": 2,
      "onto": 1
     },
     "t0": 15.2,
     "t1": 20.0,
     "ok": true,
     "why": "put",
     "ask": 0,
     "of_ask": 3
    },
    {
     "call": {
      "call": "take",
      "thing": 3
     },
     "t0": 20.0,
     "t1": 24.8,
     "ok": true,
     "why": "taken",
     "ask": 0,
     "of_ask": 4
    },
    {
     "call": {
      "call": "put",
      "thing": 3,
      "onto": 2
     },
     "t0": 24.8,
     "t1": 29.2,
     "ok": true,
     "why": "put",
     "ask": 0,
     "of_ask": 5
    }
   ]
  },
  {
   "id": "push-jt-1209c-robodojo-generalization-96",
   "title": "Push the T",
   "note": "One atomic move, called directly: the T is pushed in strokes, looked at from above between them, until it lies on its pad.",
   "task": "push_T",
   "direct": true,
   "instruction": "the block to push onto the pad (#1, the blue T-shaped block)",
   "layout": 46,
   "seconds": 24.12,
   "asks": [
    {
     "n": 0,
     "kind": "direct",
     "t": 0.0,
     "reasoning": "",
     "calls": [
      {
       "call": "push",
       "line": "push #1 to lie as #2"
      }
     ],
     "image": false,
     "told": [],
     "wrong": []
    }
   ],
   "calls": [
    {
     "call": {
      "call": "push",
      "line": "push #1 to lie as #2"
     },
     "t0": 0.0,
     "t1": 24.12,
     "ok": true,
     "why": "ended",
     "ask": 0,
     "of_ask": 0
    }
   ]
  },
  {
   "id": "coin-model-g-1210-robodojo-precision-294",
   "title": "Coin into the piggy bank",
   "note": "One hand takes the coin flat, the other takes it over by its edge in the air, and inserts it into the slot.",
   "task": "deposit_coin",
   "instruction": "Pick up the coin from the holder and insert it precisely into the coin bank.",
   "layout": 44,
   "seconds": 42.6,
   "asks": [
    {
     "n": 0,
     "kind": "first",
     "t": 0.0,
     "reasoning": "The coin is on the right and the bank is in the left hand's part of the table. The right hand takes the coin, the left hand regrips it in the air, and the left hand inserts it edge-down into the slot on the pig's back.",
     "calls": [
      {
       "call": "take",
       "thing": 1
      },
      {
       "call": "regrip",
       "thing": 1,
       "by": "the upper edge of the coin"
      },
      {
       "call": "insert",
       "thing": 1,
       "into": 2,
       "down": [
        501.0,
        259.0
       ]
      },
      {
       "call": "done"
      }
     ],
     "image": true,
     "told": [],
     "wrong": []
    }
   ],
   "calls": [
    {
     "call": {
      "call": "take",
      "thing": 1
     },
     "t0": 0.0,
     "t1": 13.8,
     "ok": true,
     "why": "taken",
     "ask": 0,
     "of_ask": 0
    },
    {
     "call": {
      "call": "regrip",
      "thing": 1,
      "by": "the upper edge of the coin"
     },
     "t0": 13.8,
     "t1": 30.6,
     "ok": true,
     "why": "taken",
     "ask": 0,
     "of_ask": 1
    },
    {
     "call": {
      "call": "insert",
      "thing": 1,
      "into": 2,
      "down": [
       501.0,
       259.0
      ]
     },
     "t0": 30.6,
     "t1": 42.6,
     "ok": true,
     "why": "put",
     "ask": 0,
     "of_ask": 2
    }
   ]
  },
  {
   "id": "xylo-model3-1211-robodojo-precision-245",
   "title": "Play the xylophone",
   "note": "One take and one knock: the mallet strikes every key, left to right, and the simulator calls it done.",
   "task": "play_Xylophone",
   "instruction": "Pick up the mallet and strike all xylophone keys from left to right.",
   "layout": 45,
   "seconds": 26.6,
   "asks": [
    {
     "n": 0,
     "kind": "first",
     "t": 0.0,
     "reasoning": "The eight keys 2-9 run left to right, so I take the mallet and knock on them in that order, then put it down.",
     "calls": [
      {
       "call": "take",
       "thing": 1
      },
      {
       "call": "knock",
       "thing": 1,
       "on": [
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9
       ]
      },
      {
       "call": "put",
       "thing": 1,
       "at": [
        320.0,
        301.0
       ]
      },
      {
       "call": "done"
      }
     ],
     "image": true,
     "told": [],
     "wrong": []
    }
   ],
   "calls": [
    {
     "call": {
      "call": "take",
      "thing": 1
     },
     "t0": 0.0,
     "t1": 5.6,
     "ok": true,
     "why": "taken",
     "ask": 0,
     "of_ask": 0
    },
    {
     "call": {
      "call": "knock",
      "thing": 1,
      "on": [
       2,
       3,
       4,
       5,
       6,
       7,
       8,
       9
      ]
     },
     "t0": 5.6,
     "t1": 26.6,
     "ok": false,
     "why": "ended",
     "ask": 0,
     "of_ask": 1
    }
   ]
  },
  {
   "id": "agent-1210-robodojo-generalization-494",
   "title": "Nesting dolls by size",
   "note": "Five dolls in a row, smallest to largest. One doll is out of the right hand's reach; the model hands the job to the left hand through the middle of the table.",
   "task": "sort_nesting_dolls_by_size",
   "instruction": "Arrange the five nesting dolls in a row from left to right, from smallest to largest.",
   "layout": 44,
   "seconds": 62.6,
   "asks": [
    {
     "n": 0,
     "kind": "first",
     "t": 0.0,
     "reasoning": "Line the dolls up along v≈230 at x=160,245,330,415,500 in size order 1,2,3,4,5, moving doll 1 away from the spot doll 4 needs before placing 4.",
     "calls": [
      {
       "call": "take",
       "thing": 2
      },
      {
       "call": "put",
       "thing": 2,
       "at": [
        245.0,
        230.0
       ]
      },
      {
       "call": "take",
       "thing": 1
      },
      {
       "call": "put",
       "thing": 1,
       "at": [
        160.0,
        230.0
       ]
      },
      {
       "call": "take",
       "thing": 3
      },
      {
       "call": "put",
       "thing": 3,
       "at": [
        330.0,
        230.0
       ]
      },
      {
       "call": "take",
       "thing": 4
      },
      {
       "call": "put",
       "thing": 4,
       "at": [
        415.0,
        230.0
       ]
      },
      {
       "call": "take",
       "thing": 5
      },
      {
       "call": "put",
       "thing": 5,
       "at": [
        500.0,
        230.0
       ]
      },
      {
       "call": "done"
      }
     ],
     "image": true,
     "told": [],
     "wrong": []
    },
    {
     "n": 1,
     "kind": "not made",
     "t": 17.4,
     "reasoning": "Doll 1 is in the right hand but the spot left of doll 2 is left-hand only, so I park it in the shared zone, retake it with the left hand and set it left of doll 2. Then dolls 3, 4 and 5 go to the right of doll 2, all at about v=230 so the row stays straight.",
     "calls": [
      {
       "call": "put",
       "thing": 1,
       "at": [
        300.0,
        262.0
       ],
       "facing": {
        "long side": "across"
       }
      },
      {
       "call": "take",
       "thing": 1
      },
      {
       "call": "put",
       "thing": 1,
       "at": [
        160.0,
        230.0
       ]
      },
      {
       "call": "take",
       "thing": 3
      },
      {
       "call": "put",
       "thing": 3,
       "at": [
        330.0,
        230.0
       ]
      },
      {
       "call": "take",
       "thing": 4
      },
      {
       "call": "put",
       "thing": 4,
       "at": [
        410.0,
        230.0
       ]
      },
      {
       "call": "take",
       "thing": 5
      },
      {
       "call": "put",
       "thing": 5,
       "at": [
        495.0,
        230.0
       ]
      },
      {
       "call": "done"
      }
     ],
     "image": true,
     "told": [
      "{\"call\": \"put\", \"thing\": 1, \"at\": [160.0, 230.0]} came to 'no way': the right hand holds thing 1 and cannot reach that place from above; the left hand can; thing 1 is still in the right hand"
     ],
     "wrong": []
    }
   ],
   "calls": [
    {
     "call": {
      "call": "take",
      "thing": 2
     },
     "t0": 0.0,
     "t1": 5.2,
     "ok": true,
     "why": "taken",
     "ask": 0,
     "of_ask": 0
    },
    {
     "call": {
      "call": "put",
      "thing": 2,
      "at": [
       245.0,
       230.0
      ]
     },
     "t0": 5.2,
     "t1": 10.2,
     "ok": true,
     "why": "put",
     "ask": 0,
     "of_ask": 1
    },
    {
     "call": {
      "call": "take",
      "thing": 1
     },
     "t0": 10.2,
     "t1": 17.4,
     "ok": true,
     "why": "taken",
     "ask": 0,
     "of_ask": 2
    },
    {
     "call": {
      "call": "put",
      "thing": 1,
      "at": [
       160.0,
       230.0
      ]
     },
     "t0": 17.4,
     "t1": 17.4,
     "ok": false,
     "why": "no way",
     "ask": 0,
     "of_ask": 3
    },
    {
     "call": {
      "call": "put",
      "thing": 1,
      "at": [
       300.0,
       262.0
      ],
      "facing": {
       "long side": "across"
      }
     },
     "t0": 17.4,
     "t1": 22.4,
     "ok": true,
     "why": "put",
     "ask": 1,
     "of_ask": 0
    },
    {
     "call": {
      "call": "take",
      "thing": 1
     },
     "t0": 22.4,
     "t1": 26.4,
     "ok": true,
     "why": "taken",
     "ask": 1,
     "of_ask": 1
    },
    {
     "call": {
      "call": "put",
      "thing": 1,
      "at": [
       160.0,
       230.0
      ]
     },
     "t0": 26.4,
     "t1": 31.2,
     "ok": true,
     "why": "put",
     "ask": 1,
     "of_ask": 2
    },
    {
     "call": {
      "call": "take",
      "thing": 3
     },
     "t0": 31.2,
     "t1": 35.8,
     "ok": true,
     "why": "taken",
     "ask": 1,
     "of_ask": 3
    },
    {
     "call": {
      "call": "put",
      "thing": 3,
      "at": [
       330.0,
       230.0
      ]
     },
     "t0": 35.8,
     "t1": 42.2,
     "ok": true,
     "why": "put",
     "ask": 1,
     "of_ask": 4
    },
    {
     "call": {
      "call": "take",
      "thing": 4
     },
     "t0": 42.2,
     "t1": 47.4,
     "ok": true,
     "why": "taken",
     "ask": 1,
     "of_ask": 5
    },
    {
     "call": {
      "call": "put",
      "thing": 4,
      "at": [
       410.0,
       230.0
      ]
     },
     "t0": 47.4,
     "t1": 53.0,
     "ok": true,
     "why": "put",
     "ask": 1,
     "of_ask": 6
    },
    {
     "call": {
      "call": "take",
      "thing": 5
     },
     "t0": 53.0,
     "t1": 57.8,
     "ok": true,
     "why": "taken",
     "ask": 1,
     "of_ask": 7
    },
    {
     "call": {
      "call": "put",
      "thing": 5,
      "at": [
       495.0,
       230.0
      ]
     },
     "t0": 57.8,
     "t1": 62.6,
     "ok": true,
     "why": "put",
     "ask": 1,
     "of_ask": 8
    }
   ]
  },
  {
   "id": "tubes-model-e-1210-robodojo-precision-144",
   "title": "Test tubes into the rack",
   "note": "Each tube is stood upright over its hole, cap end up, and let go of once it is in.",
   "task": "insert_tubes",
   "instruction": "Insert the three tubes into the rack one by one.",
   "layout": 44,
   "seconds": 82.6,
   "asks": [
    {
     "n": 0,
     "kind": "first",
     "t": 0.0,
     "reasoning": "Take each tube in turn and stand it in a free hole of the rack, then finish so the hands return to start.",
     "calls": [
      {
       "call": "take",
       "thing": 1
      },
      {
       "call": "insert",
       "thing": 1,
       "into": 4,
       "down": [
        247.0,
        273.0
       ]
      },
      {
       "call": "take",
       "thing": 2
      },
      {
       "call": "insert",
       "thing": 2,
       "into": 4,
       "down": [
        405.0,
        299.0
       ]
      },
      {
       "call": "take",
       "thing": 3
      },
      {
       "call": "insert",
       "thing": 3,
       "into": 4,
       "down": [
        452.0,
        241.0
       ]
      },
      {
       "call": "done"
      }
     ],
     "image": true,
     "told": [],
     "wrong": []
    }
   ],
   "calls": [
    {
     "call": {
      "call": "take",
      "thing": 1
     },
     "t0": 0.0,
     "t1": 9.0,
     "ok": true,
     "why": "taken",
     "ask": 0,
     "of_ask": 0
    },
    {
     "call": {
      "call": "insert",
      "thing": 1,
      "into": 4,
      "down": [
       247.0,
       273.0
      ]
     },
     "t0": 9.0,
     "t1": 23.4,
     "ok": true,
     "why": "put",
     "ask": 0,
     "of_ask": 1
    },
    {
     "call": {
      "call": "take",
      "thing": 2
     },
     "t0": 23.4,
     "t1": 28.6,
     "ok": true,
     "why": "taken",
     "ask": 0,
     "of_ask": 2
    },
    {
     "call": {
      "call": "insert",
      "thing": 2,
      "into": 4,
      "down": [
       405.0,
       299.0
      ]
     },
     "t0": 28.6,
     "t1": 44.0,
     "ok": true,
     "why": "put",
     "ask": 0,
     "of_ask": 3
    },
    {
     "call": {
      "call": "take",
      "thing": 3
     },
     "t0": 44.0,
     "t1": 49.4,
     "ok": true,
     "why": "taken",
     "ask": 0,
     "of_ask": 4
    },
    {
     "call": {
      "call": "insert",
      "thing": 3,
      "into": 4,
      "down": [
       452.0,
       241.0
      ]
     },
     "t0": 49.4,
     "t1": 82.6,
     "ok": true,
     "why": "put",
     "ask": 0,
     "of_ask": 5
    }
   ]
  },
  {
   "id": "plug-model-l46d-1211-robodojo-precision-96",
   "title": "Plug in the charger",
   "note": "The strip is first set ready, then the charger is taken and pressed into it.",
   "task": "plug_in_charger",
   "instruction": "Plug the charger into the power strip.",
   "layout": 46,
   "seconds": 36.4,
   "asks": [
    {
     "n": 0,
     "kind": "first",
     "t": 0.0,
     "reasoning": "The strip must lie ready for the charger before a plug insert, so I take the strip and put it ready for the charger, then take the charger and plug it in.",
     "calls": [
      {
       "call": "take",
       "thing": 2
      },
      {
       "call": "put",
       "thing": 2,
       "ready for": 1
      },
      {
       "call": "take",
       "thing": 1
      },
      {
       "call": "insert",
       "thing": 1,
       "into": 2,
       "plug": true
      },
      {
       "call": "done"
      }
     ],
     "image": true,
     "told": [],
     "wrong": []
    }
   ],
   "calls": [
    {
     "call": {
      "call": "take",
      "thing": 2
     },
     "t0": 0.0,
     "t1": 5.6,
     "ok": true,
     "why": "taken",
     "ask": 0,
     "of_ask": 0
    },
    {
     "call": {
      "call": "put",
      "thing": 2,
      "ready for": 1
     },
     "t0": 5.6,
     "t1": 11.6,
     "ok": true,
     "why": "put",
     "ask": 0,
     "of_ask": 1
    },
    {
     "call": {
      "call": "take",
      "thing": 1
     },
     "t0": 11.6,
     "t1": 19.2,
     "ok": true,
     "why": "taken",
     "ask": 0,
     "of_ask": 2
    },
    {
     "call": {
      "call": "insert",
      "thing": 1,
      "into": 2,
      "plug": true
     },
     "t0": 19.2,
     "t1": 36.4,
     "ok": true,
     "why": "put",
     "ask": 0,
     "of_ask": 3
    }
   ]
  },
  {
   "id": "pour-loop3-1211-robodojo-precision-194",
   "title": "Pour the balls into the vase",
   "note": "Taken by the cup, mouth to mouth over the vase, tipped, and set back.",
   "task": "pour_balls_into_vase",
   "instruction": "Pour all the balls from the cup into the vase.",
   "layout": 44,
   "seconds": 48.0,
   "asks": [
    {
     "n": 0,
     "kind": "first",
     "t": 0.0,
     "reasoning": "The cup is in the left hand's part and the vase in the right hand's part, so the cup is moved to the both-hands area first. It is then taken again and poured into the vase, and set down upright before done.",
     "calls": [
      {
       "call": "take",
       "thing": 1
      },
      {
       "call": "put",
       "thing": 1,
       "at": [
        320.0,
        301.0
       ]
      },
      {
       "call": "take",
       "thing": 1
      },
      {
       "call": "pour",
       "thing": 1,
       "into": 2
      },
      {
       "call": "put",
       "thing": 1,
       "at": [
        320.0,
        301.0
       ]
      },
      {
       "call": "done"
      }
     ],
     "image": true,
     "told": [],
     "wrong": []
    }
   ],
   "calls": [
    {
     "call": {
      "call": "take",
      "thing": 1
     },
     "t0": 0.0,
     "t1": 7.0,
     "ok": true,
     "why": "taken",
     "ask": 0,
     "of_ask": 0
    },
    {
     "call": {
      "call": "put",
      "thing": 1,
      "at": [
       320.0,
       301.0
      ]
     },
     "t0": 7.0,
     "t1": 13.4,
     "ok": true,
     "why": "put",
     "ask": 0,
     "of_ask": 1
    },
    {
     "call": {
      "call": "take",
      "thing": 1
     },
     "t0": 13.4,
     "t1": 18.2,
     "ok": true,
     "why": "taken",
     "ask": 0,
     "of_ask": 2
    },
    {
     "call": {
      "call": "pour",
      "thing": 1,
      "into": 2
     },
     "t0": 18.2,
     "t1": 43.4,
     "ok": true,
     "why": "poured",
     "ask": 0,
     "of_ask": 3
    },
    {
     "call": {
      "call": "put",
      "thing": 1,
      "at": [
       320.0,
       301.0
      ]
     },
     "t0": 43.4,
     "t1": 48.0,
     "ok": true,
     "why": "put",
     "ask": 0,
     "of_ask": 4
    }
   ]
  },
  {
   "id": "agent-1210-robodojo-generalization-44",
   "title": "Stack the bowls",
   "note": "Three bowls, each taken and set into the next.",
   "task": "stack_bowls",
   "instruction": "Stack the three bowls together.",
   "layout": 44,
   "seconds": 36.6,
   "asks": [
    {
     "n": 0,
     "kind": "first",
     "t": 0.0,
     "reasoning": "Stack on bowl 2, far from the hand rest spots: bowl 3 goes in directly with the right hand, and bowl 1 is handed over by setting it down at the centre of the both-hands zone and taking it again.",
     "calls": [
      {
       "call": "take",
       "thing": 3
      },
      {
       "call": "put",
       "thing": 3,
       "into": 2
      },
      {
       "call": "take",
       "thing": 1
      },
      {
       "call": "put",
       "thing": 1,
       "at": [
        320.0,
        253.0
       ]
      },
      {
       "call": "take",
       "thing": 1
      },
      {
       "call": "put",
       "thing": 1,
       "into": 2
      },
      {
       "call": "done"
      }
     ],
     "image": true,
     "told": [],
     "wrong": []
    }
   ],
   "calls": [
    {
     "call": {
      "call": "take",
      "thing": 3
     },
     "t0": 0.0,
     "t1": 8.6,
     "ok": true,
     "why": "taken",
     "ask": 0,
     "of_ask": 0
    },
    {
     "call": {
      "call": "put",
      "thing": 3,
      "into": 2
     },
     "t0": 8.6,
     "t1": 15.2,
     "ok": true,
     "why": "put",
     "ask": 0,
     "of_ask": 1
    },
    {
     "call": {
      "call": "take",
      "thing": 1
     },
     "t0": 15.2,
     "t1": 20.4,
     "ok": true,
     "why": "taken",
     "ask": 0,
     "of_ask": 2
    },
    {
     "call": {
      "call": "put",
      "thing": 1,
      "at": [
       320.0,
       253.0
      ]
     },
     "t0": 20.4,
     "t1": 26.8,
     "ok": true,
     "why": "put",
     "ask": 0,
     "of_ask": 3
    },
    {
     "call": {
      "call": "take",
      "thing": 1
     },
     "t0": 26.8,
     "t1": 31.4,
     "ok": true,
     "why": "taken",
     "ask": 0,
     "of_ask": 4
    },
    {
     "call": {
      "call": "put",
      "thing": 1,
      "into": 2
     },
     "t0": 31.4,
     "t1": 36.6,
     "ok": true,
     "why": "put",
     "ask": 0,
     "of_ask": 5
    }
   ]
  },
  {
   "id": "agent-1210-robodojo-long-horizon-194",
   "title": "Tic-tac-toe",
   "note": "The model plays the game; each move is a take and a put onto a cell it names by pixel.",
   "task": "play_tic_tac_toe",
   "instruction": "Play tic-tac-toe as the first player and fill the board with the opponent.",
   "layout": 44,
   "seconds": 72.4,
   "asks": [
    {
     "n": 0,
     "kind": "first",
     "t": 0.0,
     "reasoning": "Open with the centre cell of the board using gold ring 1, then wait for the opponent's reply before continuing with the next piece.",
     "calls": [
      {
       "call": "take",
       "thing": 2
      },
      {
       "call": "put",
       "thing": 2,
       "onto": 1,
       "part": {
        "name": "cell",
        "row": 1,
        "col": 1
       }
      },
      {
       "call": "wait"
      }
     ],
     "image": true,
     "told": [],
     "wrong": []
    },
    {
     "n": 1,
     "kind": "next",
     "t": 19.2,
     "reasoning": "Ring 1 is in the centre and the opponent has replied; I place rings 2-5 in free cells, waiting for the opponent after each put except the last, which fills the board.",
     "calls": [
      {
       "call": "take",
       "thing": 3
      },
      {
       "call": "put",
       "thing": 3,
       "onto": 1,
       "part": {
        "name": "cell"
       }
      },
      {
       "call": "wait"
      },
      {
       "call": "take",
       "thing": 4
      },
      {
       "call": "put",
       "thing": 4,
       "onto": 1,
       "part": {
        "name": "cell"
       }
      },
      {
       "call": "wait"
      },
      {
       "call": "take",
       "thing": 5
      },
      {
       "call": "put",
       "thing": 5,
       "onto": 1,
       "part": {
        "name": "cell"
       }
      },
      {
       "call": "wait"
      }
     ],
     "image": true,
     "told": [],
     "wrong": []
    },
    {
     "n": 2,
     "kind": "next",
     "t": 65.2,
     "reasoning": "Thing 6 is my fifth piece; place it in the one remaining free cell of the board, then wait for the opponent's move.",
     "calls": [
      {
       "call": "take",
       "thing": 6
      },
      {
       "call": "put",
       "thing": 6,
       "onto": 1,
       "part": {
        "name": "cell"
       }
      },
      {
       "call": "wait"
      },
      {
       "call": "done"
      }
     ],
     "image": true,
     "told": [],
     "wrong": []
    }
   ],
   "calls": [
    {
     "call": {
      "call": "take",
      "thing": 2
     },
     "t0": 0.0,
     "t1": 7.4,
     "ok": true,
     "why": "taken",
     "ask": 0,
     "of_ask": 0
    },
    {
     "call": {
      "call": "put",
      "thing": 2,
      "onto": 1,
      "part": {
       "name": "cell",
       "row": 1,
       "col": 1
      }
     },
     "t0": 7.4,
     "t1": 13.2,
     "ok": true,
     "why": "put",
     "ask": 0,
     "of_ask": 1
    },
    {
     "call": {
      "call": "wait"
     },
     "t0": 13.2,
     "t1": 19.2,
     "ok": true,
     "why": "waited",
     "ask": 0,
     "of_ask": 2
    },
    {
     "call": {
      "call": "take",
      "thing": 3
     },
     "t0": 19.2,
     "t1": 24.0,
     "ok": true,
     "why": "taken",
     "ask": 1,
     "of_ask": 0
    },
    {
     "call": {
      "call": "put",
      "thing": 3,
      "onto": 1,
      "part": {
       "name": "cell"
      }
     },
     "t0": 24.0,
     "t1": 28.6,
     "ok": true,
     "why": "put",
     "ask": 1,
     "of_ask": 1
    },
    {
     "call": {
      "call": "wait"
     },
     "t0": 28.6,
     "t1": 34.2,
     "ok": true,
     "why": "waited",
     "ask": 1,
     "of_ask": 2
    },
    {
     "call": {
      "call": "take",
      "thing": 4
     },
     "t0": 34.2,
     "t1": 38.6,
     "ok": true,
     "why": "taken",
     "ask": 1,
     "of_ask": 3
    },
    {
     "call": {
      "call": "put",
      "thing": 4,
      "onto": 1,
      "part": {
       "name": "cell"
      }
     },
     "t0": 38.6,
     "t1": 43.8,
     "ok": true,
     "why": "put",
     "ask": 1,
     "of_ask": 4
    },
    {
     "call": {
      "call": "wait"
     },
     "t0": 43.8,
     "t1": 50.2,
     "ok": true,
     "why": "waited",
     "ask": 1,
     "of_ask": 5
    },
    {
     "call": {
      "call": "take",
      "thing": 5
     },
     "t0": 50.2,
     "t1": 54.8,
     "ok": true,
     "why": "taken",
     "ask": 1,
     "of_ask": 6
    },
    {
     "call": {
      "call": "put",
      "thing": 5,
      "onto": 1,
      "part": {
       "name": "cell"
      }
     },
     "t0": 54.8,
     "t1": 59.4,
     "ok": true,
     "why": "put",
     "ask": 1,
     "of_ask": 7
    },
    {
     "call": {
      "call": "wait"
     },
     "t0": 59.4,
     "t1": 65.2,
     "ok": true,
     "why": "waited",
     "ask": 1,
     "of_ask": 8
    },
    {
     "call": {
      "call": "take",
      "thing": 6
     },
     "t0": 65.2,
     "t1": 70.0,
     "ok": true,
     "why": "taken",
     "ask": 2,
     "of_ask": 0
    },
    {
     "call": {
      "call": "put",
      "thing": 6,
      "onto": 1,
      "part": {
       "name": "cell"
      }
     },
     "t0": 70.0,
     "t1": 72.4,
     "ok": false,
     "why": "ended",
     "ask": 2,
     "of_ask": 1
    }
   ]
  }
 ],
 "gallery": [
  {
   "id": "g-push-jt-1209c-robodojo-generalization-96",
   "title": "Push the T",
   "task": "push_T: push",
   "by_model": false,
   "instruction": ""
  },
  {
   "id": "g-fold-k21-robodojo-generalization-170",
   "title": "Fold the jacket",
   "task": "fold_clothes: fold",
   "by_model": false,
   "instruction": ""
  },
  {
   "id": "g-conveyor-h26-robodojo-memory-94",
   "title": "Pick the twin off the belt",
   "task": "match_and_pick_from_conveyor: chase",
   "by_model": false,
   "instruction": ""
  },
  {
   "id": "g-push-jt-1209c-robodojo-generalization-95",
   "title": "Push the T, another table",
   "task": "push_T: push",
   "by_model": false,
   "instruction": ""
  },
  {
   "id": "g-put-agent-1210-robodojo-long-horizon-144",
   "title": "Bottles into the dustbin",
   "task": "put_bottles_into_dustbin: a model's calls",
   "by_model": true,
   "instruction": "Pick up the bottles and throw them into the dustbin, using handover when needed."
  },
  {
   "id": "g-fold-k21-robodojo-generalization-194",
   "title": "Fold the jacket, cluttered",
   "task": "fold_clothes: fold",
   "by_model": false,
   "instruction": ""
  },
  {
   "id": "g-press-p2-robodojo-memory-246",
   "title": "Press by number",
   "task": "press_by_number: press",
   "by_model": false,
   "instruction": ""
  },
  {
   "id": "g-put-agent-1210-robodojo-open-194",
   "title": "Stack blocks as told",
   "task": "stack_blocks_by_language: a model's calls",
   "by_model": true,
   "instruction": "stack the blocks from bottom to top in the order of blue, green, and red, then reset the robot arm."
  },
  {
   "id": "g-put-agent-1210-robodojo-memory-44",
   "title": "Cover the blocks",
   "task": "cover_blocks: a model's calls",
   "by_model": true,
   "instruction": "Cover the blocks from left to right, remember their colors, then uncover them in the order: red, green, and blue."
  },
  {
   "id": "g-put-agent-1210-robodojo-generalization-569",
   "title": "Stack the blocks, another table",
   "task": "stack_blocks: a model's calls",
   "by_model": true,
   "instruction": "Stack the three blocks with different textures."
  },
  {
   "id": "g-conveyor-h26-robodojo-memory-96",
   "title": "Pick off the belt, another layout",
   "task": "match_and_pick_from_conveyor: chase",
   "by_model": false,
   "instruction": ""
  },
  {
   "id": "g-put-sweep-model2-1210-robodojo-generalization-294",
   "title": "Clear the table into the dustpan",
   "task": "sweep_blocks: a model's calls",
   "by_model": true,
   "instruction": "Pick up the broom, hand it over to the right hand, then use the dustpan to sweep the objects."
  },
  {
   "id": "g-align-a5-robodojo-open-44",
   "title": "Align the blocks",
   "task": "align_blocks: sweep",
   "by_model": false,
   "instruction": ""
  },
  {
   "id": "g-put-agent-1210-robodojo-memory-294",
   "title": "Imitate the sorting",
   "task": "imitate_sorting_sequence: a model's calls",
   "by_model": true,
   "instruction": "Observe the object placement order, remember it, then place the corresponding objects into the basket in the same order."
  },
  {
   "id": "g-put-agent-1209-robodojo-memory-194",
   "title": "Swap the T",
   "task": "swap_T: a model's calls",
   "by_model": true,
   "instruction": "Pick up the two T-shaped blocks, swap their positions, and place them back with the correct orientations."
  },
  {
   "id": "g-pour-q38-robodojo-generalization-320",
   "title": "Pour the drink",
   "task": "pour_liquid_into_cup: pour",
   "by_model": false,
   "instruction": ""
  },
  {
   "id": "g-put-agent-1209-robodojo-open-244",
   "title": "Classify by language",
   "task": "classify_objects_by_language: a model's calls",
   "by_model": true,
   "instruction": "Put wooden_toy objects into the left basket, chocolate_bar objects into the middle basket, and pepper objects into the right basket, then reset the robot arm."
  },
  {
   "id": "g-knock-x4-robodojo-precision-246",
   "title": "Xylophone, another layout",
   "task": "play_Xylophone: knock",
   "by_model": false,
   "instruction": ""
  },
  {
   "id": "g-push-jt-1209c-robodojo-generalization-70",
   "title": "Push the T, plain table",
   "task": "push_T: push",
   "by_model": false,
   "instruction": ""
  },
  {
   "id": "g-put-pour-loop2-1211-robodojo-precision-195",
   "title": "Pour the balls, another layout",
   "task": "pour_balls_into_vase: a model's calls",
   "by_model": true,
   "instruction": "Pour all the balls from the cup into the vase."
  }
 ],
 "libero": [
  {
   "id": "libero-pro-goal-10",
   "suite": "LIBERO-Pro · goal",
   "task": "open the top layer of the drawer and put the bowl inside",
   "seconds": 139.8,
   "plans": [
    {
     "kind": "plan",
     "plan": [
      {
       "skill": "open_drawer",
       "target": "9",
       "level": "top"
      },
      {
       "skill": "pick",
       "target": "7"
      },
      {
       "skill": "place_in",
       "target": "9"
      }
     ],
     "reason": "The bowl #7 stands well clear of cabinet #9's front, so the top drawer can be opened first and the bowl then picked and placed into it.",
     "t": 0.0,
     "image": true
    }
   ],
   "tools": [
    {
     "tool": "localize",
     "args": {
      "mark": "9",
      "kind": "blob"
     },
     "t0": 18.6,
     "t1": 30.7,
     "ok": null
    },
    {
     "tool": "open_drawer",
     "args": {
      "mark": "9",
      "level": "top"
     },
     "t0": 32.2,
     "t1": 91.0,
     "ok": true
    },
    {
     "tool": "localize",
     "args": {
      "mark": "7",
      "kind": "rim"
     },
     "t0": 90.8,
     "t1": 97.6,
     "ok": null
    },
    {
     "tool": "grasp_rim",
     "args": {
      "mark": "7"
     },
     "t0": 98.3,
     "t1": 118.9,
     "ok": true
    },
    {
     "tool": "place_in",
     "args": {
      "mark": "9",
      "mode": "drawer"
     },
     "t0": 119.4,
     "t1": 139.8,
     "ok": true
    }
   ]
  },
  {
   "id": "libero-pro-goal-21",
   "suite": "LIBERO-Pro · goal",
   "task": "turn on the stove",
   "seconds": 35.1,
   "plans": [
    {
     "kind": "plan",
     "plan": [
      {
       "skill": "turn_on",
       "target": "8"
      }
     ],
     "reason": "The stove is object #8 with its knob accessible on the side, so a single turn_on call on it completes the task.",
     "t": 0.0,
     "image": true
    }
   ],
   "tools": [
    {
     "tool": "localize",
     "args": {
      "mark": "8",
      "kind": "blob"
     },
     "t0": 10.8,
     "t1": 14.2,
     "ok": null
    },
    {
     "tool": "turn_on",
     "args": {
      "mark": "8"
     },
     "t0": 14.2,
     "t1": 35.1,
     "ok": "True"
    }
   ]
  },
  {
   "id": "libero-pro-goal-29",
   "suite": "LIBERO-Pro · goal",
   "task": "put the wine bottle on the rack",
   "seconds": 249.2,
   "plans": [
    {
     "kind": "plan",
     "plan": [
      {
       "skill": "pick",
       "target": "4"
      },
      {
       "skill": "place_on",
       "target": "7"
      }
     ],
     "reason": "The wine bottle is #4 and the rack is the slatted wooden structure on the dark red base (#7), while #2 is the cabinet with the drawer handles, so the bottle is picked and placed on #7.",
     "t": 0.0,
     "image": true
    },
    {
     "kind": "replan",
     "plan": [
      {
       "skill": "pick",
       "target": "6"
      },
      {
       "skill": "place_on",
       "target": "5"
      }
     ],
     "reason": "The wine bottle is #6, lying free on the table, and the wooden slatted rack is #5 (with #8 as its base), so the remaining steps are to pick the bottle and place it on the rack; the earlier bowl move was not needed.",
     "t": 118.2,
     "image": true
    }
   ],
   "tools": [
    {
     "tool": "localize",
     "args": {
      "mark": "7",
      "kind": "blob"
     },
     "t0": 11.4,
     "t1": 29.9,
     "ok": null
    },
    {
     "tool": "localize",
     "args": {
      "mark": "4",
      "kind": "blob"
     },
     "t0": 33.9,
     "t1": 39.2,
     "ok": null
    },
    {
     "tool": "grasp_top",
     "args": {
      "mark": "4"
     },
     "t0": 39.7,
     "t1": 50.7,
     "ok": true
    },
    {
     "tool": "place_on",
     "args": {
      "mark": "7",
      "mode": "surface"
     },
     "t0": 48.3,
     "t1": 118.2,
     "ok": false
    },
    {
     "tool": "localize",
     "args": {
      "mark": "5",
      "kind": "blob"
     },
     "t0": 118.2,
     "t1": 122.2,
     "ok": null
    },
    {
     "tool": "localize",
     "args": {
      "mark": "6",
      "kind": "blob"
     },
     "t0": 122.2,
     "t1": 124.9,
     "ok": null
    },
    {
     "tool": "grasp_top",
     "args": {
      "mark": "6"
     },
     "t0": 126.8,
     "t1": 194.2,
     "ok": false
    },
    {
     "tool": "grasp_top",
     "args": {
      "mark": "6",
      "mode": "touch"
     },
     "t0": 191.5,
     "t1": 249.2,
     "ok": false
    }
   ]
  },
  {
   "id": "libero-pro-goal-36",
   "suite": "LIBERO-Pro · goal",
   "task": "put the wine bottle in the bowl",
   "seconds": 42.4,
   "plans": [
    {
     "kind": "plan",
     "plan": [
      {
       "skill": "pick",
       "target": "3"
      },
      {
       "skill": "place_in",
       "target": "5"
      }
     ],
     "reason": "#3 is the dark wine bottle with a cork, standing on the table; #5 is the patterned bowl right in front of it (#7 is a flat striped plate), so I pick the bottle and put it in the bowl.",
     "t": 0.0,
     "image": true
    }
   ],
   "tools": [
    {
     "tool": "localize",
     "args": {
      "mark": "5",
      "kind": "blob"
     },
     "t0": 11.2,
     "t1": 16.6,
     "ok": null
    },
    {
     "tool": "localize",
     "args": {
      "mark": "3",
      "kind": "blob"
     },
     "t0": 16.6,
     "t1": 18.5,
     "ok": null
    },
    {
     "tool": "grasp_top",
     "args": {
      "mark": "3"
     },
     "t0": 19.0,
     "t1": 30.1,
     "ok": true
    },
    {
     "tool": "place_in",
     "args": {
      "mark": "5"
     },
     "t0": 28.5,
     "t1": 42.4,
     "ok": true
    }
   ]
  },
  {
   "id": "libero-pro-goal-33",
   "suite": "LIBERO-Pro · goal",
   "task": "put the plate on the stove",
   "seconds": 148.4,
   "plans": [
    {
     "kind": "plan",
     "plan": [
      {
       "skill": "pick",
       "target": "7"
      },
      {
       "skill": "place_on",
       "target": "2"
      }
     ],
     "reason": "The plate is #7, the one with red rings, and the stove is #2, the burner block with the knob; nothing is in the way, so the robot picks the plate up and sets it centred on the stove.",
     "t": 0.0,
     "image": true
    }
   ],
   "tools": [
    {
     "tool": "localize",
     "args": {
      "mark": "2",
      "kind": "blob"
     },
     "t0": 11.0,
     "t1": 17.6,
     "ok": null
    },
    {
     "tool": "localize",
     "args": {
      "mark": "7",
      "kind": "rim"
     },
     "t0": 17.6,
     "t1": 67.4,
     "ok": null
    },
    {
     "tool": "grasp_under_rim",
     "args": {
      "mark": "7"
     },
     "t0": 69.2,
     "t1": 123.2,
     "ok": true
    },
    {
     "tool": "place_on",
     "args": {
      "mark": "2",
      "mode": "surface"
     },
     "t0": 121.6,
     "t1": 148.4,
     "ok": true
    }
   ]
  },
  {
   "id": "libero-pro-goal-18",
   "suite": "LIBERO-Pro · goal",
   "task": "put the cream cheese on the bowl",
   "seconds": 63.3,
   "plans": [
    {
     "kind": "plan",
     "plan": [
      {
       "skill": "pick",
       "target": "2"
      },
      {
       "skill": "place_on",
       "target": "5"
      }
     ],
     "reason": "The close-up shows #2 is the cream cheese box (its label reads 'Cream Cheese') and #5 is the patterned bowl, so the robot picks up #2 and sets it on top of #5.",
     "t": 0.0,
     "image": true
    }
   ],
   "tools": [
    {
     "tool": "localize",
     "args": {
      "mark": "5",
      "kind": "blob"
     },
     "t0": 8.5,
     "t1": 15.3,
     "ok": null
    },
    {
     "tool": "localize",
     "args": {
      "mark": "2",
      "kind": "blob"
     },
     "t0": 15.3,
     "t1": 18.6,
     "ok": null
    },
    {
     "tool": "grasp_top",
     "args": {
      "mark": "2",
      "mode": "touch"
     },
     "t0": 19.2,
     "t1": 44.6,
     "ok": true
    },
    {
     "tool": "place_on",
     "args": {
      "mark": "5",
      "mode": "surface"
     },
     "t0": 42.1,
     "t1": 63.3,
     "ok": true
    }
   ]
  },
  {
   "id": "libero-pro-goal-51",
   "suite": "LIBERO-Pro · goal",
   "task": "turn off the stove",
   "seconds": 69.2,
   "plans": [
    {
     "kind": "plan",
     "plan": [
      {
       "skill": "turn_off",
       "target": "3"
      }
     ],
     "reason": "Object #3 is the stove (flat burner with a knob behind it), so turning it off with its knob completes the task.",
     "t": 0.0,
     "image": true
    },
    {
     "kind": "replan",
     "plan": [
      {
       "skill": "turn_off",
       "target": "3"
      }
     ],
     "reason": "Object #3 is the stove (the knob is just behind it) and nothing is in the way, so the failed turn_off(#3) with no stated cause is worth one more try.",
     "t": null,
     "image": true
    }
   ],
   "tools": [
    {
     "tool": "localize",
     "args": {
      "mark": "3",
      "kind": "blob"
     },
     "t0": 13.4,
     "t1": 18.4,
     "ok": null
    },
    {
     "tool": "turn_off",
     "args": {
      "mark": "3"
     },
     "t0": 18.4,
     "t1": 37.3,
     "ok": "False"
    },
    {
     "tool": "localize",
     "args": {
      "mark": "3",
      "kind": "blob"
     },
     "t0": 38.6,
     "t1": 39.9,
     "ok": null
    },
    {
     "tool": "turn_off",
     "args": {
      "mark": "3"
     },
     "t0": 39.9,
     "t1": 69.2,
     "ok": "False"
    }
   ]
  },
  {
   "id": "libero-pro-object-12",
   "suite": "LIBERO-Pro · object",
   "task": "pick the ketchup and place it in the basket",
   "seconds": 47.5,
   "plans": [
    {
     "kind": "plan",
     "plan": [
      {
       "skill": "pick",
       "target": "7"
      },
      {
       "skill": "place_in",
       "target": "3"
      }
     ],
     "reason": "The close-up label on #7 reads 'Tomato Ketchup' (#4 is the look-alike BBQ sauce), and #3 is the basket.",
     "t": 0.0,
     "image": true
    }
   ],
   "tools": [
    {
     "tool": "localize",
     "args": {
      "mark": "3",
      "kind": "blob"
     },
     "t0": 6.3,
     "t1": 13.3,
     "ok": null
    },
    {
     "tool": "localize",
     "args": {
      "mark": "7",
      "kind": "blob"
     },
     "t0": 13.3,
     "t1": 16.8,
     "ok": null
    },
    {
     "tool": "grasp_top",
     "args": {
      "mark": "7"
     },
     "t0": 17.3,
     "t1": 29.1,
     "ok": true
    },
    {
     "tool": "place_in",
     "args": {
      "mark": "3"
     },
     "t0": 27.2,
     "t1": 47.5,
     "ok": true
    }
   ]
  },
  {
   "id": "libero-pro-object-21",
   "suite": "LIBERO-Pro · object",
   "task": "pick the milk and place it in the basket",
   "seconds": 52.3,
   "plans": [
    {
     "kind": "plan",
     "plan": [
      {
       "skill": "pick",
       "target": "4"
      },
      {
       "skill": "place_in",
       "target": "3"
      }
     ],
     "reason": "Object #4 is the carton labelled \"Dairy Fresh Milk\" (not the orange juice #6 or the butter #7), and #3 is the wicker basket, so pick #4 and place it in #3.",
     "t": 0.0,
     "image": true
    }
   ],
   "tools": [
    {
     "tool": "localize",
     "args": {
      "mark": "3",
      "kind": "blob"
     },
     "t0": 4.0,
     "t1": 11.8,
     "ok": null
    },
    {
     "tool": "localize",
     "args": {
      "mark": "4",
      "kind": "blob"
     },
     "t0": 11.8,
     "t1": 16.3,
     "ok": null
    },
    {
     "tool": "grasp_top",
     "args": {
      "mark": "4"
     },
     "t0": 16.8,
     "t1": 28.4,
     "ok": true
    },
    {
     "tool": "place_in",
     "args": {
      "mark": "3"
     },
     "t0": 24.4,
     "t1": 52.3,
     "ok": true
    }
   ]
  },
  {
   "id": "libero-pro-object-27",
   "suite": "LIBERO-Pro · object",
   "task": "pick the orange juice and place it in the basket",
   "seconds": 48.0,
   "plans": [
    {
     "kind": "plan",
     "plan": [
      {
       "skill": "pick",
       "target": "1"
      },
      {
       "skill": "place_in",
       "target": "3"
      }
     ],
     "reason": "The closeup of #1 reads 'Orange Juice' on the carton and #3 is the woven basket, so picking #1 and placing it in #3 completes the task.",
     "t": 0.0,
     "image": true
    }
   ],
   "tools": [
    {
     "tool": "localize",
     "args": {
      "mark": "3",
      "kind": "blob"
     },
     "t0": 8.0,
     "t1": 14.8,
     "ok": null
    },
    {
     "tool": "localize",
     "args": {
      "mark": "1",
      "kind": "blob"
     },
     "t0": 14.8,
     "t1": 17.9,
     "ok": null
    },
    {
     "tool": "grasp_top",
     "args": {
      "mark": "1"
     },
     "t0": 18.5,
     "t1": 30.2,
     "ok": true
    },
    {
     "tool": "place_in",
     "args": {
      "mark": "3"
     },
     "t0": 28.1,
     "t1": 48.0,
     "ok": true
    }
   ]
  },
  {
   "id": "libero-pro-object-18",
   "suite": "LIBERO-Pro · object",
   "task": "pick the butter and place it in the basket",
   "seconds": 64.8,
   "plans": [
    {
     "kind": "plan",
     "plan": [
      {
       "skill": "pick",
       "target": "4"
      },
      {
       "skill": "place_in",
       "target": "3"
      }
     ],
     "reason": "The close-up of #4 reads 'Farm Fresh Butter' (#7 is chocolate pudding, #1 orange juice), and #3 is the basket, so pick #4 and place it in #3.",
     "t": 0.0,
     "image": true
    }
   ],
   "tools": [
    {
     "tool": "localize",
     "args": {
      "mark": "3",
      "kind": "blob"
     },
     "t0": 8.3,
     "t1": 14.6,
     "ok": null
    },
    {
     "tool": "localize",
     "args": {
      "mark": "4",
      "kind": "blob"
     },
     "t0": 14.6,
     "t1": 19.1,
     "ok": null
    },
    {
     "tool": "grasp_top",
     "args": {
      "mark": "4",
      "mode": "touch"
     },
     "t0": 19.8,
     "t1": 42.5,
     "ok": true
    },
    {
     "tool": "place_in",
     "args": {
      "mark": "3"
     },
     "t0": 40.8,
     "t1": 64.8,
     "ok": true
    }
   ]
  },
  {
   "id": "libero-pro-spatial-9",
   "suite": "LIBERO-Pro · spatial",
   "task": "pick the akita black bowl on the cookies box and place it on the plate",
   "seconds": 226.5,
   "plans": [
    {
     "kind": "plan",
     "plan": [
      {
       "skill": "pick",
       "target": "4"
      },
      {
       "skill": "place_on",
       "target": "6"
      }
     ],
     "reason": "Bowl #4 is the one sitting on the cookies box (#5), while bowl #2 is on the cabinet, so #4 is picked and placed on the plate #6.",
     "t": 0.0,
     "image": true
    },
    {
     "kind": "replan",
     "plan": [
      {
       "skill": "pick",
       "target": "4"
      },
      {
       "skill": "place_on",
       "target": "6"
      }
     ],
     "reason": "Bowl #4 is still sitting on the cookies box #5 (bowl #2 is on the cabinet), so retry picking #4 and place it on the plate #6.",
     "t": 139.3,
     "image": true
    }
   ],
   "tools": [
    {
     "tool": "localize",
     "args": {
      "mark": "6",
      "kind": "rim"
     },
     "t0": 8.6,
     "t1": 29.0,
     "ok": null
    },
    {
     "tool": "localize",
     "args": {
      "mark": "4",
      "kind": "rim"
     },
     "t0": 29.0,
     "t1": 39.8,
     "ok": null
    },
    {
     "tool": "grasp_rim",
     "args": {
      "mark": "4"
     },
     "t0": 40.9,
     "t1": 139.3,
     "ok": false
    },
    {
     "tool": "localize",
     "args": {
      "mark": "6",
      "kind": "rim"
     },
     "t0": 140.4,
     "t1": 161.6,
     "ok": null
    },
    {
     "tool": "localize",
     "args": {
      "mark": "4",
      "kind": "rim"
     },
     "t0": 161.6,
     "t1": 171.7,
     "ok": null
    },
    {
     "tool": "grasp_rim",
     "args": {
      "mark": "4"
     },
     "t0": 172.6,
     "t1": 194.2,
     "ok": true
    },
    {
     "tool": "place_on",
     "args": {
      "mark": "6"
     },
     "t0": 208.4,
     "t1": 226.5,
     "ok": null
    }
   ]
  },
  {
   "id": "libero-pro-spatial-28",
   "suite": "LIBERO-Pro · spatial",
   "task": "pick the akita black bowl on the wooden cabinet and place it on the plate",
   "seconds": 97.8,
   "plans": [
    {
     "kind": "plan",
     "plan": [
      {
       "skill": "pick",
       "target": "2"
      },
      {
       "skill": "place_on",
       "target": "3"
      }
     ],
     "reason": "Bowl #2 is the black-patterned (akita) bowl on top of the wooden cabinet #5; #1 is the same kind of bowl but it sits on the stove #4, so pick #2 and place it on the red-striped plate #3.",
     "t": 0.0,
     "image": true
    }
   ],
   "tools": [
    {
     "tool": "localize",
     "args": {
      "mark": "3",
      "kind": "rim"
     },
     "t0": 10.6,
     "t1": 20.3,
     "ok": null
    },
    {
     "tool": "localize",
     "args": {
      "mark": "2",
      "kind": "rim"
     },
     "t0": 20.3,
     "t1": 41.3,
     "ok": null
    },
    {
     "tool": "grasp_rim",
     "args": {
      "mark": "2"
     },
     "t0": 42.3,
     "t1": 64.0,
     "ok": true
    },
    {
     "tool": "place_on",
     "args": {
      "mark": "3"
     },
     "t0": 80.5,
     "t1": 97.8,
     "ok": null
    }
   ]
  },
  {
   "id": "libero-pro-spatial-39",
   "suite": "LIBERO-Pro · spatial",
   "task": "pick the akita black bowl on the top of the cabinet and place it on the plate",
   "seconds": 109.2,
   "plans": [
    {
     "kind": "plan",
     "plan": [
      {
       "skill": "pick",
       "target": "2"
      },
      {
       "skill": "place_on",
       "target": "5"
      }
     ],
     "reason": "Bowl #2 is the patterned black bowl on top of the cabinet (#4), and #5 is the only plate (white with red stripes), so pick #2 and place it on #5.",
     "t": 0.0,
     "image": true
    }
   ],
   "tools": [
    {
     "tool": "localize",
     "args": {
      "mark": "5",
      "kind": "rim"
     },
     "t0": 9.8,
     "t1": 30.6,
     "ok": null
    },
    {
     "tool": "localize",
     "args": {
      "mark": "2",
      "kind": "rim"
     },
     "t0": 30.6,
     "t1": 51.9,
     "ok": null
    },
    {
     "tool": "grasp_rim",
     "args": {
      "mark": "2"
     },
     "t0": 52.9,
     "t1": 74.6,
     "ok": true
    },
    {
     "tool": "place_on",
     "args": {
      "mark": "5"
     },
     "t0": 91.7,
     "t1": 109.2,
     "ok": null
    }
   ]
  },
  {
   "id": "libero-pro-spatial-21",
   "suite": "LIBERO-Pro · spatial",
   "task": "pick the akita black bowl on the stove and place it on the plate",
   "seconds": 76.6,
   "plans": [
    {
     "kind": "plan",
     "plan": [
      {
       "skill": "pick",
       "target": "1"
      },
      {
       "skill": "place_on",
       "target": "3"
      }
     ],
     "reason": "Bowl #1 is the black patterned bowl sitting on the stove (#4), whereas the look-alike #2 is on the cabinet top, and #3 is the red-striped plate, so pick #1 and place it on #3.",
     "t": 0.0,
     "image": true
    }
   ],
   "tools": [
    {
     "tool": "localize",
     "args": {
      "mark": "3",
      "kind": "rim"
     },
     "t0": 9.7,
     "t1": 20.0,
     "ok": null
    },
    {
     "tool": "localize",
     "args": {
      "mark": "1",
      "kind": "rim"
     },
     "t0": 20.0,
     "t1": 27.5,
     "ok": null
    },
    {
     "tool": "grasp_rim",
     "args": {
      "mark": "1"
     },
     "t0": 28.1,
     "t1": 49.3,
     "ok": true
    },
    {
     "tool": "place_on",
     "args": {
      "mark": "3"
     },
     "t0": 47.4,
     "t1": 76.6,
     "ok": true
    }
   ]
  }
 ],
 "again": [
  {
   "id": "plug-model-l44b-1210-robodojo-precision-94",
   "title": "Which end goes in?",
   "note": "The insert needs to know which end of the charger goes down. The model had pointed at a pixel off the charger; told so, it points at the free end, and the plug goes in.",
   "task": "plug_in_charger",
   "instruction": "Plug the charger into the power strip.",
   "layout": 44,
   "seconds": 35.2,
   "asks": [
    {
     "n": 0,
     "kind": "first",
     "t": 0.0,
     "reasoning": "The charger is a plug, so the strip is first taken and laid ready for it, then the charger is taken and inserted into the strip.",
     "calls": [
      {
       "call": "take",
       "thing": 2
      },
      {
       "call": "put",
       "thing": 2,
       "ready for": 1
      },
      {
       "call": "take",
       "thing": 1
      },
      {
       "call": "insert",
       "thing": 1,
       "into": 2,
       "plug": true,
       "down": [
        216.0,
        294.0
       ]
      },
      {
       "call": "done"
      }
     ],
     "image": true,
     "told": [],
     "wrong": []
    },
    {
     "n": 1,
     "kind": "not made",
     "t": 17.8,
     "reasoning": "The insert needs a pixel on an end of the charger; the left hand holds the upper end, so the lower end at [207, 309] is the free one that goes in.",
     "calls": [
      {
       "call": "insert",
       "thing": 1,
       "into": 2,
       "plug": true,
       "down": [
        207.0,
        309.0
       ]
      }
     ],
     "image": true,
     "told": [
      "{\"call\": \"insert\", \"thing\": 1, \"into\": 2, \"plug\": true, \"down\": [216.0, 294.0]} came to 'no end said': '(216.0, 294.0)' was not found on thing 1 in the picture. Say \"down\" (the end that goes in) or \"up\" (the end that stays up) by what shows of it; a pixel has to be on one end of it, not its middle: where it lay when it was taken its two ends were at [225, 281] and [207, 309]; thing 1 is still in the left hand, held as it was taken"
     ],
     "wrong": []
    }
   ],
   "calls": [
    {
     "call": {
      "call": "take",
      "thing": 2
     },
     "t0": 0.0,
     "t1": 5.0,
     "ok": true,
     "why": "taken",
     "ask": 0,
     "of_ask": 0
    },
    {
     "call": {
      "call": "put",
      "thing": 2,
      "ready for": 1
     },
     "t0": 5.0,
     "t1": 12.6,
     "ok": true,
     "why": "put",
     "ask": 0,
     "of_ask": 1
    },
    {
     "call": {
      "call": "take",
      "thing": 1
     },
     "t0": 12.6,
     "t1": 17.8,
     "ok": true,
     "why": "taken",
     "ask": 0,
     "of_ask": 2
    },
    {
     "call": {
      "call": "insert",
      "thing": 1,
      "into": 2,
      "plug": true,
      "down": [
       216.0,
       294.0
      ]
     },
     "t0": 17.8,
     "t1": 17.8,
     "ok": false,
     "why": "no end said",
     "ask": 0,
     "of_ask": 3
    },
    {
     "call": {
      "call": "insert",
      "thing": 1,
      "into": 2,
      "plug": true,
      "down": [
       207.0,
       309.0
      ]
     },
     "t0": 17.8,
     "t1": 35.2,
     "ok": true,
     "why": "put",
     "ask": 1,
     "of_ask": 0
    }
   ],
   "kind": "again"
  },
  {
   "id": "agent-1210-robodojo-generalization-494",
   "title": "Out of this hand's reach",
   "note": "The right hand cannot set the smallest doll that far left. Told that the left hand can, the model parks the doll in the middle and lets the left hand take it from there.",
   "task": "sort_nesting_dolls_by_size",
   "instruction": "Arrange the five nesting dolls in a row from left to right, from smallest to largest.",
   "layout": 44,
   "seconds": 62.6,
   "asks": [
    {
     "n": 0,
     "kind": "first",
     "t": 0.0,
     "reasoning": "Line the dolls up along v≈230 at x=160,245,330,415,500 in size order 1,2,3,4,5, moving doll 1 away from the spot doll 4 needs before placing 4.",
     "calls": [
      {
       "call": "take",
       "thing": 2
      },
      {
       "call": "put",
       "thing": 2,
       "at": [
        245.0,
        230.0
       ]
      },
      {
       "call": "take",
       "thing": 1
      },
      {
       "call": "put",
       "thing": 1,
       "at": [
        160.0,
        230.0
       ]
      },
      {
       "call": "take",
       "thing": 3
      },
      {
       "call": "put",
       "thing": 3,
       "at": [
        330.0,
        230.0
       ]
      },
      {
       "call": "take",
       "thing": 4
      },
      {
       "call": "put",
       "thing": 4,
       "at": [
        415.0,
        230.0
       ]
      },
      {
       "call": "take",
       "thing": 5
      },
      {
       "call": "put",
       "thing": 5,
       "at": [
        500.0,
        230.0
       ]
      },
      {
       "call": "done"
      }
     ],
     "image": true,
     "told": [],
     "wrong": []
    },
    {
     "n": 1,
     "kind": "not made",
     "t": 17.4,
     "reasoning": "Doll 1 is in the right hand but the spot left of doll 2 is left-hand only, so I park it in the shared zone, retake it with the left hand and set it left of doll 2. Then dolls 3, 4 and 5 go to the right of doll 2, all at about v=230 so the row stays straight.",
     "calls": [
      {
       "call": "put",
       "thing": 1,
       "at": [
        300.0,
        262.0
       ],
       "facing": {
        "long side": "across"
       }
      },
      {
       "call": "take",
       "thing": 1
      },
      {
       "call": "put",
       "thing": 1,
       "at": [
        160.0,
        230.0
       ]
      },
      {
       "call": "take",
       "thing": 3
      },
      {
       "call": "put",
       "thing": 3,
       "at": [
        330.0,
        230.0
       ]
      },
      {
       "call": "take",
       "thing": 4
      },
      {
       "call": "put",
       "thing": 4,
       "at": [
        410.0,
        230.0
       ]
      },
      {
       "call": "take",
       "thing": 5
      },
      {
       "call": "put",
       "thing": 5,
       "at": [
        495.0,
        230.0
       ]
      },
      {
       "call": "done"
      }
     ],
     "image": true,
     "told": [
      "{\"call\": \"put\", \"thing\": 1, \"at\": [160.0, 230.0]} came to 'no way': the right hand holds thing 1 and cannot reach that place from above; the left hand can; thing 1 is still in the right hand"
     ],
     "wrong": []
    }
   ],
   "calls": [
    {
     "call": {
      "call": "take",
      "thing": 2
     },
     "t0": 0.0,
     "t1": 5.2,
     "ok": true,
     "why": "taken",
     "ask": 0,
     "of_ask": 0
    },
    {
     "call": {
      "call": "put",
      "thing": 2,
      "at": [
       245.0,
       230.0
      ]
     },
     "t0": 5.2,
     "t1": 10.2,
     "ok": true,
     "why": "put",
     "ask": 0,
     "of_ask": 1
    },
    {
     "call": {
      "call": "take",
      "thing": 1
     },
     "t0": 10.2,
     "t1": 17.4,
     "ok": true,
     "why": "taken",
     "ask": 0,
     "of_ask": 2
    },
    {
     "call": {
      "call": "put",
      "thing": 1,
      "at": [
       160.0,
       230.0
      ]
     },
     "t0": 17.4,
     "t1": 17.4,
     "ok": false,
     "why": "no way",
     "ask": 0,
     "of_ask": 3
    },
    {
     "call": {
      "call": "put",
      "thing": 1,
      "at": [
       300.0,
       262.0
      ],
      "facing": {
       "long side": "across"
      }
     },
     "t0": 17.4,
     "t1": 22.4,
     "ok": true,
     "why": "put",
     "ask": 1,
     "of_ask": 0
    },
    {
     "call": {
      "call": "take",
      "thing": 1
     },
     "t0": 22.4,
     "t1": 26.4,
     "ok": true,
     "why": "taken",
     "ask": 1,
     "of_ask": 1
    },
    {
     "call": {
      "call": "put",
      "thing": 1,
      "at": [
       160.0,
       230.0
      ]
     },
     "t0": 26.4,
     "t1": 31.2,
     "ok": true,
     "why": "put",
     "ask": 1,
     "of_ask": 2
    },
    {
     "call": {
      "call": "take",
      "thing": 3
     },
     "t0": 31.2,
     "t1": 35.8,
     "ok": true,
     "why": "taken",
     "ask": 1,
     "of_ask": 3
    },
    {
     "call": {
      "call": "put",
      "thing": 3,
      "at": [
       330.0,
       230.0
      ]
     },
     "t0": 35.8,
     "t1": 42.2,
     "ok": true,
     "why": "put",
     "ask": 1,
     "of_ask": 4
    },
    {
     "call": {
      "call": "take",
      "thing": 4
     },
     "t0": 42.2,
     "t1": 47.4,
     "ok": true,
     "why": "taken",
     "ask": 1,
     "of_ask": 5
    },
    {
     "call": {
      "call": "put",
      "thing": 4,
      "at": [
       410.0,
       230.0
      ]
     },
     "t0": 47.4,
     "t1": 53.0,
     "ok": true,
     "why": "put",
     "ask": 1,
     "of_ask": 6
    },
    {
     "call": {
      "call": "take",
      "thing": 5
     },
     "t0": 53.0,
     "t1": 57.8,
     "ok": true,
     "why": "taken",
     "ask": 1,
     "of_ask": 7
    },
    {
     "call": {
      "call": "put",
      "thing": 5,
      "at": [
       495.0,
       230.0
      ]
     },
     "t0": 57.8,
     "t1": 62.6,
     "ok": true,
     "why": "put",
     "ask": 1,
     "of_ask": 8
    }
   ],
   "kind": "again"
  },
  {
   "id": "xylo-model3-1211-robodojo-precision-246",
   "title": "No way from this grip",
   "note": "Held as it was taken, the mallet cannot reach the first key. The model sets it down and takes it again; when that take misses, it asks for a fresh look first.",
   "task": "play_Xylophone",
   "instruction": "Pick up the mallet and strike all xylophone keys from left to right.",
   "layout": 46,
   "seconds": 52.2,
   "asks": [
    {
     "n": 0,
     "kind": "first",
     "t": 0.0,
     "reasoning": "Take the mallet first, then strike the eight keys in left-to-right order (pink 2, orange 3, yellow 4, green 5, light blue 6, blue 7, purple 8, violet 9), then put the mallet down.",
     "calls": [
      {
       "call": "take",
       "thing": 1
      },
      {
       "call": "knock",
       "thing": 1,
       "on": [
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9
       ]
      }
     ],
     "image": true,
     "told": [],
     "wrong": []
    },
    {
     "n": 1,
     "kind": "not made",
     "t": 5.6,
     "reasoning": "The left hand could not bring the mallet over the first key as held, so I put it down at the centre of 'both hands' and take it again, which changes the grip, then knock on all keys.",
     "calls": [
      {
       "call": "put",
       "thing": 1,
       "at": [
        320.0,
        301.0
       ]
      },
      {
       "call": "take",
       "thing": 1
      },
      {
       "call": "knock",
       "thing": 1,
       "on": [
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9
       ]
      }
     ],
     "image": true,
     "told": [
      "{\"call\": \"knock\", \"thing\": 1, \"on\": [2, 3, 4, 5, 6, 7, 8, 9]} came to 'no way': the left hand struck none of them and could not bring thing 1 over thing 2 to strike it as it holds it now; thing 1 is still in the left hand. What it struck is struck: to strike the rest, put thing 1 down at a point both hands reach, take it again (it is then held another way), and knock on the things not yet struck"
     ],
     "wrong": []
    },
    {
     "n": 2,
     "kind": "not made",
     "t": 18.2,
     "reasoning": "The mallet lies on the table at the cross after a missed take, so it is not in a hand and no key has been struck. It must be looked at again, taken, then used to knock keys 2 to 9 in left-to-right order.",
     "calls": [
      {
       "call": "look"
      },
      {
       "call": "take",
       "thing": 1
      },
      {
       "call": "knock",
       "thing": 1,
       "on": [
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9
       ]
      }
     ],
     "image": true,
     "told": [
      "{\"call\": \"take\", \"thing\": 1} came to 'missed'"
     ],
     "wrong": []
    }
   ],
   "calls": [
    {
     "call": {
      "call": "take",
      "thing": 1
     },
     "t0": 0.0,
     "t1": 5.6,
     "ok": true,
     "why": "taken",
     "ask": 0,
     "of_ask": 0
    },
    {
     "call": {
      "call": "knock",
      "thing": 1,
      "on": [
       2,
       3,
       4,
       5,
       6,
       7,
       8,
       9
      ]
     },
     "t0": 5.6,
     "t1": 5.6,
     "ok": false,
     "why": "no way",
     "ask": 0,
     "of_ask": 1
    },
    {
     "call": {
      "call": "put",
      "thing": 1,
      "at": [
       320.0,
       301.0
      ]
     },
     "t0": 5.6,
     "t1": 11.8,
     "ok": true,
     "why": "put",
     "ask": 1,
     "of_ask": 0
    },
    {
     "call": {
      "call": "take",
      "thing": 1
     },
     "t0": 11.8,
     "t1": 18.2,
     "ok": false,
     "why": "missed",
     "ask": 1,
     "of_ask": 1
    },
    {
     "call": {
      "call": "look"
     },
     "t0": 18.2,
     "t1": 25.2,
     "ok": true,
     "why": "looked",
     "ask": 2,
     "of_ask": 0
    },
    {
     "call": {
      "call": "take",
      "thing": 1
     },
     "t0": 25.2,
     "t1": 30.8,
     "ok": true,
     "why": "taken",
     "ask": 2,
     "of_ask": 1
    },
    {
     "call": {
      "call": "knock",
      "thing": 1,
      "on": [
       2,
       3,
       4,
       5,
       6,
       7,
       8,
       9
      ]
     },
     "t0": 30.8,
     "t1": 52.2,
     "ok": false,
     "why": "ended",
     "ask": 2,
     "of_ask": 2
    }
   ],
   "kind": "again"
  }
 ],
 "atoms": [
  {
   "atom": "take",
   "what": "the jaws closed where the wrist camera leads them",
   "task": "stack_blocks: a model's calls",
   "speed": 2
  },
  {
   "atom": "put",
   "what": "as it was taken, so it is set down",
   "task": "cover_blocks: a model's calls",
   "speed": 2
  },
  {
   "atom": "insert",
   "what": "stood upright over a seen opening, in, let go",
   "task": "insert_tubes: a model's calls",
   "speed": 2
  },
  {
   "atom": "regrip",
   "what": "the other hand takes it over, in the air",
   "task": "deposit_coin: a model's calls",
   "speed": 2
  },
  {
   "atom": "pour",
   "what": "mouth over mouth, tipped, set back",
   "task": "pour_liquid_into_cup: pour",
   "speed": 3
  },
  {
   "atom": "knock",
   "what": "strike places in turn with a held stick",
   "task": "play_Xylophone: knock",
   "speed": 3
  },
  {
   "atom": "press",
   "what": "a button pressed down and let up",
   "task": "press_by_number: press",
   "speed": 3
  },
  {
   "atom": "push",
   "what": "slid over the table, never lifted, picture after picture",
   "task": "push_T: push",
   "speed": 3
  },
  {
   "atom": "fold",
   "what": "a cloth folded over onto itself",
   "task": "fold_clothes: fold",
   "speed": 4
  },
  {
   "atom": "sweep",
   "what": "things swept along the table, onto one line",
   "task": "align_blocks: sweep",
   "speed": 2
  },
  {
   "atom": "chase",
   "what": "a thing on a moving belt, followed and taken",
   "task": "match_and_pick_from_conveyor: chase",
   "speed": 2
  }
 ],
 "servo": {
  "takes": [
   {
    "id": "take0",
    "kind": "take",
    "arm": "left",
    "task": "stack_blocks",
    "looks": [
     {
      "img": "assets/servo/take0-0.jpg",
      "tick": 68,
      "used": true,
      "across_mm": -0.9,
      "cut": false
     },
     {
      "img": "assets/servo/take0-1.jpg",
      "tick": 73,
      "used": true,
      "across_mm": -1.2,
      "cut": false
     },
     {
      "img": "assets/servo/take0-2.jpg",
      "tick": 78,
      "used": true,
      "across_mm": -1.3,
      "cut": false
     },
     {
      "img": "assets/servo/take0-3.jpg",
      "tick": 83,
      "used": true,
      "across_mm": -1.3,
      "cut": false
     },
     {
      "img": "assets/servo/take0-4.jpg",
      "tick": 88,
      "used": true,
      "across_mm": -1.1,
      "cut": false
     },
     {
      "img": "assets/servo/take0-5.jpg",
      "tick": 93,
      "used": false,
      "across_mm": null,
      "cut": true
     }
    ],
    "name": "brown block"
   },
   {
    "id": "take1",
    "kind": "take",
    "arm": "left",
    "task": "pour_liquid_into_cup",
    "looks": [
     {
      "img": "assets/servo/take1-0.jpg",
      "tick": 10,
      "used": false,
      "across_mm": -7.0,
      "cut": true
     },
     {
      "img": "assets/servo/take1-1.jpg",
      "tick": 15,
      "used": true,
      "across_mm": -7.0,
      "cut": true
     },
     {
      "img": "assets/servo/take1-2.jpg",
      "tick": 20,
      "used": true,
      "across_mm": -2.1,
      "cut": true
     },
     {
      "img": "assets/servo/take1-3.jpg",
      "tick": 25,
      "used": true,
      "across_mm": -2.2,
      "cut": true
     },
     {
      "img": "assets/servo/take1-4.jpg",
      "tick": 30,
      "used": true,
      "across_mm": -2.5,
      "cut": true
     },
     {
      "img": "assets/servo/take1-5.jpg",
      "tick": 35,
      "used": true,
      "across_mm": -2.5,
      "cut": true
     },
     {
      "img": "assets/servo/take1-6.jpg",
      "tick": 40,
      "used": true,
      "across_mm": -2.6,
      "cut": true
     },
     {
      "img": "assets/servo/take1-7.jpg",
      "tick": 45,
      "used": true,
      "across_mm": -2.5,
      "cut": true
     },
     {
      "img": "assets/servo/take1-8.jpg",
      "tick": 50,
      "used": true,
      "across_mm": -2.2,
      "cut": true
     },
     {
      "img": "assets/servo/take1-9.jpg",
      "tick": 55,
      "used": false,
      "across_mm": null,
      "cut": true
     },
     {
      "img": "assets/servo/take1-10.jpg",
      "tick": 60,
      "used": false,
      "across_mm": 4.0,
      "cut": true
     },
     {
      "img": "assets/servo/take1-11.jpg",
      "tick": 65,
      "used": false,
      "across_mm": 0.2,
      "cut": true
     }
    ],
    "name": "bottle with a red cap"
   },
   {
    "id": "take2",
    "kind": "take",
    "arm": "left",
    "task": "put_bottles_into_dustbin",
    "looks": [
     {
      "img": "assets/servo/take2-0.jpg",
      "tick": 776,
      "used": false,
      "across_mm": -5.7,
      "cut": true
     },
     {
      "img": "assets/servo/take2-1.jpg",
      "tick": 781,
      "used": true,
      "across_mm": -6.0,
      "cut": true
     },
     {
      "img": "assets/servo/take2-2.jpg",
      "tick": 786,
      "used": true,
      "across_mm": -3.1,
      "cut": true
     },
     {
      "img": "assets/servo/take2-3.jpg",
      "tick": 791,
      "used": true,
      "across_mm": -1.3,
      "cut": true
     },
     {
      "img": "assets/servo/take2-4.jpg",
      "tick": 796,
      "used": true,
      "across_mm": -1.4,
      "cut": true
     },
     {
      "img": "assets/servo/take2-5.jpg",
      "tick": 801,
      "used": true,
      "across_mm": -1.3,
      "cut": true
     },
     {
      "img": "assets/servo/take2-6.jpg",
      "tick": 806,
      "used": false,
      "across_mm": null,
      "cut": true
     },
     {
      "img": "assets/servo/take2-7.jpg",
      "tick": 811,
      "used": false,
      "across_mm": null,
      "cut": true
     }
    ],
    "name": "blue-cap bottle"
   },
   {
    "id": "take3",
    "kind": "take",
    "arm": "right",
    "task": "deposit_coin",
    "looks": [
     {
      "img": "assets/servo/take3-0.jpg",
      "tick": 289,
      "used": true,
      "across_mm": -2.7,
      "cut": false
     },
     {
      "img": "assets/servo/take3-1.jpg",
      "tick": 294,
      "used": false,
      "across_mm": -1.9,
      "cut": false
     },
     {
      "img": "assets/servo/take3-2.jpg",
      "tick": 299,
      "used": false,
      "across_mm": -1.0,
      "cut": false
     },
     {
      "img": "assets/servo/take3-3.jpg",
      "tick": 304,
      "used": true,
      "across_mm": -0.7,
      "cut": false
     },
     {
      "img": "assets/servo/take3-4.jpg",
      "tick": 309,
      "used": true,
      "across_mm": -0.6,
      "cut": false
     }
    ],
    "name": "small gold coin"
   },
   {
    "id": "take4",
    "kind": "take",
    "arm": "left",
    "task": "play_Xylophone",
    "looks": [
     {
      "img": "assets/servo/take4-0.jpg",
      "tick": 82,
      "used": false,
      "across_mm": 5.5,
      "cut": false
     },
     {
      "img": "assets/servo/take4-1.jpg",
      "tick": 87,
      "used": true,
      "across_mm": 5.6,
      "cut": true
     },
     {
      "img": "assets/servo/take4-2.jpg",
      "tick": 92,
      "used": true,
      "across_mm": 1.8,
      "cut": true
     },
     {
      "img": "assets/servo/take4-3.jpg",
      "tick": 97,
      "used": true,
      "across_mm": 1.2,
      "cut": true
     },
     {
      "img": "assets/servo/take4-4.jpg",
      "tick": 102,
      "used": true,
      "across_mm": 0.4,
      "cut": true
     }
    ],
    "name": "mallet"
   },
   {
    "id": "take5",
    "kind": "take",
    "arm": "left",
    "task": "insert_tubes",
    "looks": [
     {
      "img": "assets/servo/take5-0.jpg",
      "tick": 166,
      "used": true,
      "across_mm": 1.2,
      "cut": false
     },
     {
      "img": "assets/servo/take5-1.jpg",
      "tick": 171,
      "used": true,
      "across_mm": 0.6,
      "cut": false
     },
     {
      "img": "assets/servo/take5-2.jpg",
      "tick": 176,
      "used": true,
      "across_mm": 0.1,
      "cut": false
     },
     {
      "img": "assets/servo/take5-3.jpg",
      "tick": 181,
      "used": true,
      "across_mm": -0.3,
      "cut": false
     },
     {
      "img": "assets/servo/take5-4.jpg",
      "tick": 186,
      "used": true,
      "across_mm": -0.3,
      "cut": false
     },
     {
      "img": "assets/servo/take5-5.jpg",
      "tick": 191,
      "used": true,
      "across_mm": -0.1,
      "cut": true
     }
    ],
    "name": "test tube"
   },
   {
    "id": "take6",
    "kind": "take",
    "arm": "right",
    "task": "pour_balls_into_vase",
    "looks": [
     {
      "img": "assets/servo/take6-0.jpg",
      "tick": 369,
      "used": true,
      "across_mm": -4.0,
      "cut": false
     },
     {
      "img": "assets/servo/take6-1.jpg",
      "tick": 374,
      "used": true,
      "across_mm": -1.5,
      "cut": false
     },
     {
      "img": "assets/servo/take6-2.jpg",
      "tick": 379,
      "used": true,
      "across_mm": -1.6,
      "cut": false
     },
     {
      "img": "assets/servo/take6-3.jpg",
      "tick": 384,
      "used": true,
      "across_mm": -1.8,
      "cut": false
     },
     {
      "img": "assets/servo/take6-4.jpg",
      "tick": 389,
      "used": true,
      "across_mm": -2.5,
      "cut": false
     },
     {
      "img": "assets/servo/take6-5.jpg",
      "tick": 394,
      "used": true,
      "across_mm": -2.5,
      "cut": false
     },
     {
      "img": "assets/servo/take6-6.jpg",
      "tick": 399,
      "used": true,
      "across_mm": -2.3,
      "cut": false
     },
     {
      "img": "assets/servo/take6-7.jpg",
      "tick": 404,
      "used": true,
      "across_mm": -2.0,
      "cut": false
     },
     {
      "img": "assets/servo/take6-8.jpg",
      "tick": 409,
      "used": false,
      "across_mm": null,
      "cut": true
     },
     {
      "img": "assets/servo/take6-9.jpg",
      "tick": 414,
      "used": false,
      "across_mm": null,
      "cut": true
     }
    ],
    "name": "yellow cup"
   },
   {
    "id": "take7",
    "kind": "take",
    "arm": "right",
    "task": "arrange_largest_number",
    "looks": [
     {
      "img": "assets/servo/take7-0.jpg",
      "tick": 220,
      "used": true,
      "across_mm": 0.2,
      "cut": false
     },
     {
      "img": "assets/servo/take7-1.jpg",
      "tick": 225,
      "used": true,
      "across_mm": -0.3,
      "cut": false
     },
     {
      "img": "assets/servo/take7-2.jpg",
      "tick": 230,
      "used": true,
      "across_mm": -0.6,
      "cut": false
     },
     {
      "img": "assets/servo/take7-3.jpg",
      "tick": 235,
      "used": true,
      "across_mm": -0.6,
      "cut": false
     }
    ],
    "name": "digit card 9"
   }
  ],
  "hang": {
   "id": "hang",
   "kind": "hang",
   "looks": [
    "assets/servo/hang-0.jpg",
    "assets/servo/hang-1.jpg",
    "assets/servo/hang-2.jpg"
   ]
  },
  "plug": {
   "looks": [
    "assets/servo/plug-0.jpg",
    "assets/servo/plug-1.jpg",
    "assets/servo/plug-2.jpg"
   ]
  }
 }
};
