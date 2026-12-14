function tracked() {}
function sealed() {}

export class Counter {
  @tracked count = 0;

  @tracked accessor total = 0;
}

@sealed
export class Before {}

export
@sealed
class After {}
