/**
 * @license Licensed under the Apache License, Version 2.0 (the "License"):
 *          http://www.apache.org/licenses/LICENSE-2.0
 */

/**
 * @fileoverview Code generator for Arduino Digital and Analogue input/output.
 *     Arduino built in function docs: http://arduino.cc/en/Reference/HomePage
 */
'use strict';

goog.provide('Blockly.Arduino.IO');

goog.require('Blockly.Arduino');


/**
 * Function for 'set pin' (X) to a state (Y).
 * Arduino code: setup { pinMode(X, OUTPUT); }
 *               loop  { digitalWrite(X, Y); }
 * @param {!Blockly.Block} block Block to generate the code from.
 * @return {string} Completed code.
 */
Blockly.Arduino['io_digitalwrite'] = function(block) {
  var pin = block.getFieldValue('PIN');
  var stateOutput = Blockly.Arduino.valueToCode(
      block, 'STATE', Blockly.Arduino.ORDER_ATOMIC) || 'LOW';

  Blockly.Arduino.reservePin(
      block, pin, Blockly.Arduino.PinTypes.OUTPUT, 'Digital Write');

  var pinSetupCode = 'pinMode(' + pin + ', OUTPUT);';
  Blockly.Arduino.addSetup('io_' + pin, pinSetupCode, false);

  var code = 'digitalWrite(' + pin + ', ' + stateOutput + ');\n';
  return code;
};

/**
 * Function for reading a digital pin (X).
 * Arduino code: setup { pinMode(X, INPUT); }
 *               loop  { digitalRead(X)     }
 * @param {!Blockly.Block} block Block to generate the code from.
 * @return {array} Completed code with order of operation.
 */
Blockly.Arduino['io_digitalread'] = function(block) {
  var pin = block.getFieldValue('PIN');
  Blockly.Arduino.reservePin(
      block, pin, Blockly.Arduino.PinTypes.INPUT, 'Digital Read');

  var pinSetupCode = 'pinMode(' + pin + ', INPUT);';
  Blockly.Arduino.addSetup('io_' + pin, pinSetupCode, false);

  var code = 'digitalRead(' + pin + ')';
  return [code, Blockly.Arduino.ORDER_ATOMIC];
};

/**
 * Function for setting the state (Y) of a built-in LED (X).
 * Arduino code: setup { pinMode(X, OUTPUT); }
 *               loop  { digitalWrite(X, Y); }
 * @param {!Blockly.Block} block Block to generate the code from.
 * @return {string} Completed code.
 */
Blockly.Arduino['io_builtin_led'] = function(block) {
  var pin = block.getFieldValue('BUILT_IN_LED');
  var stateOutput = Blockly.Arduino.valueToCode(
      block, 'STATE', Blockly.Arduino.ORDER_ATOMIC) || 'LOW';

  Blockly.Arduino.reservePin(
      block, pin, Blockly.Arduino.PinTypes.OUTPUT, 'Set LED');

  var pinSetupCode = 'pinMode(' + pin + ', OUTPUT);';
  Blockly.Arduino.addSetup('io_' + pin, pinSetupCode, false);

  var code = 'digitalWrite(' + pin + ', ' + stateOutput + ');\n';
  return code;
};

/**
 * Function for setting the state (Y) of an analogue output (X).
 * Arduino code: setup { pinMode(X, OUTPUT); }
 *               loop  { analogWrite(X, Y);  }
 * @param {!Blockly.Block} block Block to generate the code from.
 * @return {string} Completed code.
 */
Blockly.Arduino['io_analogwrite'] = function(block) {
  var pin = block.getFieldValue('PIN');
  var stateOutput = Blockly.Arduino.valueToCode(
      block, 'NUM', Blockly.Arduino.ORDER_ATOMIC) || '0';

  Blockly.Arduino.reservePin(
      block, pin, Blockly.Arduino.PinTypes.OUTPUT, 'Analogue Write');

  var pinSetupCode = 'pinMode(' + pin + ', OUTPUT);';
  Blockly.Arduino.addSetup('io_' + pin, pinSetupCode, false);

  // Warn if the input value is out of range
  if ((stateOutput < 0) || (stateOutput > 255)) {
    block.setWarningText('The analogue value set must be between 0 and 255',
                         'pwm_value');
  } else {
    block.setWarningText(null, 'pwm_value');
  }

  var code = 'analogWrite(' + pin + ', ' + stateOutput + ');\n';
  return code;
};

/**
 * Function for reading an analogue pin value (X).
 * Arduino code: setup { pinMode(X, INPUT); }
 *               loop  { analogRead(X)      }
 * @param {!Blockly.Block} block Block to generate the code from.
 * @return {array} Completed code with order of operation.
 */
Blockly.Arduino['io_analogread'] = function(block) {
  var pin = block.getFieldValue('PIN');
  Blockly.Arduino.reservePin(
      block, pin, Blockly.Arduino.PinTypes.INPUT, 'Analogue Read');

  var pinSetupCode = 'pinMode(' + pin + ', INPUT);';
  Blockly.Arduino.addSetup('io_' + pin, pinSetupCode, false);

  var code = 'analogRead(' + pin + ')';
  return [code, Blockly.Arduino.ORDER_ATOMIC];
};

/**
 * Value for defining a digital pin state.
 * Arduino code: loop { HIGH / LOW }
 * @param {!Blockly.Block} block Block to generate the code from.
 * @return {array} Completed code with order of operation.
 */
Blockly.Arduino['io_highlow'] = function(block) {
  var code = block.getFieldValue('STATE');
  return [code, Blockly.Arduino.ORDER_ATOMIC];
};

Blockly.Arduino['io_pulsein'] = function(block) {
  var pin = block.getFieldValue("PULSEPIN");
  var type = Blockly.Arduino.valueToCode(block, "PULSETYPE", Blockly.Arduino.ORDER_ATOMIC);

  Blockly.Arduino.reservePin(
      block, pin, Blockly.Arduino.PinTypes.INPUT, 'Pulse Pin');

  var pinSetupCode = 'pinMode(' + pin + ', INPUT);\n';
  Blockly.Arduino.addSetup('io_' + pin, pinSetupCode, false);

  var code = 'pulseIn(' + pin + ', ' + type + ')';

  return [code, Blockly.Arduino.ORDER_ATOMIC];
};

Blockly.Arduino['io_pulsetimeout'] = function(block) {
  var pin = block.getFieldValue("PULSEPIN");
  var type = Blockly.Arduino.valueToCode(block, "PULSETYPE", Blockly.Arduino.ORDER_ATOMIC);
  var timeout = Blockly.Arduino.valueToCode(block, "TIMEOUT", Blockly.Arduino.ORDER_ATOMIC);

  Blockly.Arduino.reservePin(
      block, pin, Blockly.Arduino.PinTypes.INPUT, 'Pulse Pin');

  var pinSetupCode = 'pinMode(' + pin + ', INPUT);\n';
  Blockly.Arduino.addSetup('io_' + pin, pinSetupCode, false);

  var code = 'pulseIn(' + pin + ', ' + type + ', ' + timeout + ')';

  return [code, Blockly.Arduino.ORDER_ATOMIC];
}; 

Blockly.Arduino['io_delay'] = function(block) {
  var time = Blockly.Arduino.valueToCode(block, 'TIME', Blockly.Arduino.ORDER_ATOMIC) || 0;

  var code = 'delay(' + time + ');\n';

  return code;
};

function buildCodeMotor(config) {
  let code = '';

  config.digitalPins.forEach(function(p) {
    code += `digitalWrite(${p.pin}, ${p.state});\n`;
  });

  config.pwmPins.forEach(function(p) {
    code += `analogWrite(${p.pin}, ${config.speed});\n`;
  });

  if (config.pwmPins_0) {
    config.pwmPins_0.forEach(function(p) {
       code += `analogWrite(${p.pin}, 0);\n`;
    })
  }

  return code;
}

Blockly.Arduino['io_avanzar'] = function(block) {
  var speed = Blockly.Arduino.valueToCode(
    block,
    'SPEED',
    Blockly.Arduino.ORDER_ATOMIC
  ) || 0;

  const digitalPins = [
    { pin: 2, state: 'HIGH' },
    { pin: 4, state: 'LOW' },
    { pin: 5, state: 'LOW' },
    { pin: 7, state: 'HIGH' }
  ];

  const pwmPins = [
    { pin: 3 },
    { pin: 6 }
  ];

  // Registrar pines en setup
  digitalPins.forEach(function(p) {
    Blockly.Arduino.reservePin(
      block,
      p.pin,
      Blockly.Arduino.PinTypes.OUTPUT,
      'Digital Write'
    );

    Blockly.Arduino.addSetup(
      'io_' + p.pin,
      'pinMode(' + p.pin + ', OUTPUT);',
      false
    );
  });

  pwmPins.forEach(function(p) {
    Blockly.Arduino.reservePin(
      block,
      p.pin,
      Blockly.Arduino.PinTypes.OUTPUT,
      'PWM Write'
    );

    Blockly.Arduino.addSetup(
      'io_' + p.pin,
      'pinMode(' + p.pin + ', OUTPUT);',
      false
    );
  });

  const config = {
    digitalPins: digitalPins,
    pwmPins: pwmPins,
    speed: speed
  };

  return buildCodeMotor(config);
};

Blockly.Arduino['io_retroceder'] = function(block) {
  var speed = Blockly.Arduino.valueToCode(
    block,
    'SPEED',
    Blockly.Arduino.ORDER_ATOMIC
  ) || 0;

  const digitalPins = [
    { pin: 2, state: 'LOW' },
    { pin: 4, state: 'HIGH' },
    { pin: 5, state: 'HIGH' },
    { pin: 7, state: 'LOW' }
  ];

  const pwmPins = [
    { pin: 3 },
    { pin: 6 }
  ];

  // Registrar pines en setup
  digitalPins.forEach(function(p) {
    Blockly.Arduino.reservePin(
      block,
      p.pin,
      Blockly.Arduino.PinTypes.OUTPUT,
      'Digital Write'
    );

    Blockly.Arduino.addSetup(
      'io_' + p.pin,
      'pinMode(' + p.pin + ', OUTPUT);',
      false
    );
  });

  pwmPins.forEach(function(p) {
    Blockly.Arduino.reservePin(
      block,
      p.pin,
      Blockly.Arduino.PinTypes.OUTPUT,
      'PWM Write'
    );

    Blockly.Arduino.addSetup(
      'io_' + p.pin,
      'pinMode(' + p.pin + ', OUTPUT);',
      false
    );
  });

  const config = {
    digitalPins: digitalPins,
    pwmPins: pwmPins,
    speed: speed
  };

  return buildCodeMotor(config);
};

Blockly.Arduino['io_derecha'] = function(block) {
  var speed = Blockly.Arduino.valueToCode(
    block,
    'SPEED',
    Blockly.Arduino.ORDER_ATOMIC
  ) || 0;


  var direccion = block.getFieldValue('direccion')

  let digitalPins;

  if (direccion == "adelante"){
    digitalPins = [
    { pin: 2, state: 'LOW' },
    { pin: 4, state: 'LOW' },
    { pin: 5, state: 'LOW' },
    { pin: 7, state: 'HIGH' }
  ];
  } else if (direccion == "atras"){
    digitalPins = [
    { pin: 2, state: 'LOW' },
    { pin: 4, state: 'LOW' },
    { pin: 5, state: 'HIGH' },
    { pin: 7, state: 'LOW' }
  ];
  }

  const pwmPins = [
    { pin: 3 },
  ];

  const pwmPins_0 = [
        { pin: 0 },
  ]

  // Registrar pines en setup
  digitalPins.forEach(function(p) {
    Blockly.Arduino.reservePin(
      block,
      p.pin,
      Blockly.Arduino.PinTypes.OUTPUT,
      'Digital Write'
    );

    Blockly.Arduino.addSetup(
      'io_' + p.pin,
      'pinMode(' + p.pin + ', OUTPUT);',
      false
    );
  });

  pwmPins.forEach(function(p) {
    Blockly.Arduino.reservePin(
      block,
      p.pin,
      Blockly.Arduino.PinTypes.OUTPUT,
      'PWM Write'
    );

    Blockly.Arduino.addSetup(
      'io_' + p.pin,
      'pinMode(' + p.pin + ', OUTPUT);',
      false
    );
  });

  const config = {
    digitalPins: digitalPins,
    pwmPins: pwmPins,
    pwmPins_0: pwmPins_0,
    speed: speed
  };

  return buildCodeMotor(config);
};

Blockly.Arduino['io_izquierda'] = function(block) {
  var speed = Blockly.Arduino.valueToCode(
    block,
    'SPEED',
    Blockly.Arduino.ORDER_ATOMIC
  ) || 0;

  var direccion = block.getFieldValue('direccion')

  let digitalPins;

  if (direccion == "adelante"){
    digitalPins = [
    { pin: 2, state: 'HIGH' },
    { pin: 4, state: 'LOW' },
    { pin: 5, state: 'LOW' },
    { pin: 7, state: 'LOW' }
  ];
  }
  else if (direccion == "atras"){
    digitalPins = [
    { pin: 2, state: 'LOW' },
    { pin: 4, state: 'HIGH' },
    { pin: 5, state: 'LOW' },
    { pin: 7, state: 'LOW' }
  ];
  }
  

  const pwmPins = [
    { pin: 6 },
  ];

  const pwmPins_0 = [
    { pin: 0},
  ]

  // Registrar pines en setup
  digitalPins.forEach(function(p) {
    Blockly.Arduino.reservePin(
      block,
      p.pin,
      Blockly.Arduino.PinTypes.OUTPUT,
      'Digital Write'
    );

    Blockly.Arduino.addSetup(
      'io_' + p.pin,
      'pinMode(' + p.pin + ', OUTPUT);',
      false
    );
  });

  pwmPins.forEach(function(p) {
    Blockly.Arduino.reservePin(
      block,
      p.pin,
      Blockly.Arduino.PinTypes.OUTPUT,
      'PWM Write'
    );

    Blockly.Arduino.addSetup(
      'io_' + p.pin,
      'pinMode(' + p.pin + ', OUTPUT);',
      false
    );
  });

  const config = {
    digitalPins: digitalPins,
    pwmPins: pwmPins,
    pwmPins_0: pwmPins_0,
    speed: speed
  };

  return buildCodeMotor(config);
};

Blockly.Arduino['io_frenar'] = function(block) {

  const digitalPins = [
    { pin: 2, state: 'LOW' },
    { pin: 4, state: 'LOW' },
    { pin: 5, state: 'LOW' },
    { pin: 7, state: 'LOW' }
  ];

  const pwmPins = [
    { pin: 3 },
    { pin: 6 }
  ];

  // Registrar pines en setup
  digitalPins.forEach(function(p) {
    Blockly.Arduino.reservePin(
      block,
      p.pin,
      Blockly.Arduino.PinTypes.OUTPUT,
      'Digital Write'
    );

    Blockly.Arduino.addSetup(
      'io_' + p.pin,
      'pinMode(' + p.pin + ', OUTPUT);',
      false
    );
  });

  pwmPins.forEach(function(p) {
    Blockly.Arduino.reservePin(
      block,
      p.pin,
      Blockly.Arduino.PinTypes.OUTPUT,
      'PWM Write'
    );

    Blockly.Arduino.addSetup(
      'io_' + p.pin,
      'pinMode(' + p.pin + ', OUTPUT);',
      false
    );
  });

  const config = {
    digitalPins: digitalPins,
    pwmPins: pwmPins,
    speed: 0,
  };

  return buildCodeMotor(config);
};

Blockly.Arduino['io_leer_distancia'] = function(block) {

  var pin = block.getFieldValue('PIN');

  var functionName = 'leerDistancia_' + pin;


  Blockly.Arduino.addFunction(functionName, `
float ${functionName}() {
  long duracion;

  pinMode(${pin}, OUTPUT);
  digitalWrite(${pin}, LOW);
  delayMicroseconds(2);
  digitalWrite(${pin}, HIGH);
  delayMicroseconds(10);
  digitalWrite(${pin}, LOW);

  pinMode(${pin}, INPUT);
  duracion = pulseIn(${pin}, HIGH, 30000);

  float distancia = duracion * 0.034 / 2;

  return distancia;
}
`);

  return [functionName + '()', Blockly.Arduino.ORDER_ATOMIC];
};