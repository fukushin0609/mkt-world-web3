import test from 'node:test';
import assert from 'node:assert/strict';

import {
  resolveConfirmedMeters,
  validateWalkResponse
} from '../src/game-confirmed-distance.js';

test('Use server confirmed distance',()=>{
  assert.equal(
    resolveConfirmedMeters(200,{
      addedMeters:50,
      confirmedMeters:250
    }),
    250
  );
});

test('Repeated response does not double count',()=>{
  const response={
    addedMeters:50,
    confirmedMeters:250
  };

  const first=resolveConfirmedMeters(
    200,response
  );

  assert.equal(
    resolveConfirmedMeters(first,response),
    250
  );
});

test('Server value takes priority over increment',()=>{
  assert.equal(
    resolveConfirmedMeters(200,{
      addedMeters:50,
      confirmedMeters:300
    }),
    300
  );
});

test('Reject older confirmed distance',()=>{
  assert.throws(()=>{
    resolveConfirmedMeters(250,{
      confirmedMeters:200
    });
  });
});

test('Reject negative distance',()=>{
  assert.throws(()=>{
    resolveConfirmedMeters(0,{
      confirmedMeters:-1
    });
  });
});

test('Reject invalid server distance',()=>{
  assert.throws(()=>{
    resolveConfirmedMeters(0,{
      confirmedMeters:NaN
    });
  });
});

test('Reject invalid previous distance',()=>{
  assert.throws(()=>{
    resolveConfirmedMeters(-1,{
      confirmedMeters:250
    });
  });
});

test('Existing API compatibility',()=>{
  assert.equal(
    resolveConfirmedMeters(200,{
      addedMeters:50
    }),
    250
  );
});

test('Reject negative legacy increment',()=>{
  assert.throws(()=>{
    resolveConfirmedMeters(100,{
      addedMeters:-10
    });
  });
});

test('Accept matching sequence',()=>{
  const response={lastSequence:12};

  assert.equal(
    validateWalkResponse(12,response),
    response
  );
});

test('Reject delayed previous response',()=>{
  assert.throws(()=>{
    validateWalkResponse(12,{
      lastSequence:11
    });
  },/RESPONSE_SEQUENCE_MISMATCH/);
});

test('Reject unexpected future response',()=>{
  assert.throws(()=>{
    validateWalkResponse(12,{
      lastSequence:13
    });
  });
});

test('Accept legacy response format',()=>{
  assert.deepEqual(
    validateWalkResponse(12,{
      addedMeters:50
    }),
    {addedMeters:50}
  );
});
