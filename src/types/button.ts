import { ButtonBuilder } from "discord.js";
import { formatDate } from "../utils.js";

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
    const dateStr = formatDate(date);
    const id = `${this.id}:${dateStr}`;
    this.setCustomId(id);
    return this;
  }

  incrementDate() : Button{
    this.date = new Date(this.date);
    this.date.setDate(this.date.getDate() + 1);

    const dateStr = formatDate(this.date);
    const id = `${this.id}:${dateStr}`;
    this.setCustomId(id);
    this.setLabel(dateStr);
    return this;
  }
  
  decrementDate() : Button {
    this.date = new Date(this.date);
    this.date.setDate(this.date.getDate() - 1);

    const dateStr = formatDate(this.date);
    const id = `${this.id}:${dateStr}`;
    this.setCustomId(id);
    this.setLabel(dateStr);
    return this;
  }

  incrementDay(date: Date): Button {
    if (date.getDay() < 4) {
      date.setDate(date.getDate());
    }

    const dateStr = formatDate(date);
    const id = `${this.id}:${dateStr}`;
    this.setCustomId(id);
    return this;
  }

  decrementDay(date: Date): Button {
    if (0 < date.getDay()) {
      date.setDate(date.getDate());
    }

    const dateStr = formatDate(date);
    const id = `${this.id}:${dateStr}`;
    this.setCustomId(id);
    return this;
  }
}
