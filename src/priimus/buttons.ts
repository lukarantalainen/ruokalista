import { ActionRowBuilder, ButtonStyle, EmbedBuilder } from "discord.js";

import { Button } from "../types/button.js";
import { getDate } from "../utils.js";

export namespace Day {
  export const name = "priimus:show-day";

  export function createButton(): Button {
    const date = getDate();
    return new Button(name).setLabel("Näytä päivä").setDate(date).setStyle(ButtonStyle.Primary);
  }

  export function buildButtons(date: Date): ActionRowBuilder<Button> {
    const week = Week.createButton();
    const previous = Previous.createButton(date).decrementDate();
    const next = Next.createButton(date).incrementDate();
    const row = new ActionRowBuilder<Button>().addComponents(previous, next, week);

    return row;
  }
}

export namespace Next {
  export const name = "priimus:next";

  export function createButton(date: Date): Button {
    return new Button(name).setLabel("Seuraava").setDate(date).setStyle(ButtonStyle.Secondary);
  }

  export function updateButtons(date: Date): ActionRowBuilder<Button> {
    const week = Week.createButton();
    const previous = Previous.createButton(date).decrementDate();
    const next = createButton(date).incrementDate();

    const row = new ActionRowBuilder<Button>().addComponents(previous, next, week);
    return row;
  }

}

export namespace Previous {
  export const name = "priimus:previous";

  export function createButton(date: Date): Button {
    return new Button(name).setLabel("Edellinen").setDate(date).setStyle(ButtonStyle.Secondary);
  }

  export function updateButtons(date: Date): ActionRowBuilder<Button> {
    const week = Week.createButton();
    const previous = createButton(date).decrementDate();
    const next = Next.createButton(date).incrementDate();

    const row = new ActionRowBuilder<Button>().addComponents(previous, next, week);
    return row;
  }

}

export namespace Refresh {
  export const name = "priimus:refresh";

  export function createButton(): Button {
    return new Button(name).setLabel("Päivitä").setStyle(ButtonStyle.Secondary);
  }

}

export namespace Week {
  export const name = "priimus:show-week";

  export function createButton(): Button {
    return new Button(name).setLabel("Näytä viikko").setStyle(ButtonStyle.Primary);
  }

  export function buildButtons(): ActionRowBuilder<Button> {
    const day = Day.createButton();
    const refresh = Refresh.createButton();
    const row = new ActionRowBuilder<Button>().addComponents(refresh, day);

    return row;
  }
}

export function buildEmbed(menu: string): EmbedBuilder {
  const embed = new EmbedBuilder()
    .setColor(0x4dbfbb)
    .setTitle('Priimus ruokalista')
    .setDescription(menu)

  return embed;
}
