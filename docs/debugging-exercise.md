# Debugging Exercise

## Problem

Waitlist tests failed.

## Error

ReferenceError:
waitlist is not defined

## Investigation

1. Ran npm test.
2. Read the Jest stack trace.
3. Located the problem in WaitlistQueue.js.
4. Found waitlist.enqueue(user) outside the class definition.

## Fix

Removed:

waitlist.enqueue(user);

## Result

All tests passed.