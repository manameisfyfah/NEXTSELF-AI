import test from 'node:test';
import assert from 'node:assert/strict';
import {requiredGpa} from '../src/grade.js';
test('slide example: 2.80 over 40 credits to 3.00 over 60 credits',()=>assert.ok(Math.abs(requiredGpa(2.8,40,3,20)-3.4)<1e-9));
test('unreachable target is visible',()=>assert.ok(requiredGpa(2,60,4,15)>4));
test('invalid GPA and credits rejected',()=>{assert.throws(()=>requiredGpa(4.1,40,3,20));assert.throws(()=>requiredGpa(2.8,40,3,0));});
