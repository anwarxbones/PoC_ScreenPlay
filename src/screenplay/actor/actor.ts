import { Ability } from '../abilities/ability';

export class Actor {
  private abilities = new Map<string, Ability>();
  constructor(public name: string) {}

  whoCan(ability: Ability): this {
    const key = ability.constructor.name;
    this.abilities.set(key, ability);
    return this;
  }

  abilityTo<T extends Ability>(ctor: new (...args: any[]) => T): T {
    const key = (ctor as any).name;
    const ability = this.abilities.get(key) as T | undefined;
    if (!ability) throw new Error(`${this.name} does not have ability ${key}`);
    return ability;
  }
}
