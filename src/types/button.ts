import { ButtonBuilder } from "discord.js";
import { getStringFromDate } from "../utils.js";

export interface ButtonInterface {
  name: string;
  execute: (...args: any) => Promise<void>;  
}

export class Button extends ButtonBuilder {
  id: string;
  date: Date = new Date();
  constructor(name: string) {
    super();
    this.id = name;
    this.setCustomId(this.id);
  };

  setDate(date: Date): Button {
    this.date = date;
    const dateStr = getStringFromDate(date);
    const id = `${this.id}:${dateStr}`;
    this.setCustomId(id);
    return this;
  }

  incrementDate() : Button{
    this.date = new Date(this.date);
    this.date.setDate(this.date.getDate() + 1);

    const dateStr = getStringFromDate(this.date);
    const id = `${this.id}:${dateStr}`;
    this.setCustomId(id);
    return this;
  }
  
  decrementDate() : Button {
    this.date = new Date(this.date);
    this.date.setDate(this.date.getDate() - 1);

    const dateStr = getStringFromDate(this.date);
    const id = `${this.id}:${dateStr}`;
    this.setCustomId(id);
    return this;
  }
}
