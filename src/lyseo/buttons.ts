import { ActionRowBuilder, ButtonStyle, EmbedBuilder } from "discord.js";
import { Button } from "../types/button.js";
import { getDate, getImage } from "../utils.js";

export namespace Day {
  export const name = "lyseo:show-day";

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
  export const name = "lyseo:next";

  export function createButton(date: Date): Button {
    return new Button(name).setLabel("Seuraava").setDate(date).setStyle(ButtonStyle.Secondary);
  }
}

export namespace Previous {
  export const name = "lyseo:previous";

  export function createButton(date: Date): Button {
    return new Button(name).setLabel("Edellinen").setDate(date).setStyle(ButtonStyle.Secondary);
  }
}

export namespace Refresh {
  export const name = "lyseo:refresh";

  export function createButton(): Button {
    return new Button(name).setLabel("Päivitä").setStyle(ButtonStyle.Secondary);
  }
}

export namespace Week {
  export const name = "lyseo:show-week";


  export function createButton(): Button {
    return new Button(name).setLabel("Näytä viikko").setStyle(ButtonStyle.Primary);
  }

  export async function buildButtons(): Promise<ActionRowBuilder<Button>> {
    const day = Day.createButton();
    const refresh = Refresh.createButton();
    const row = new ActionRowBuilder<Button>().addComponents(refresh, day);

    return row;
  }
}

export async function buildEmbed(menu: string): Promise<EmbedBuilder> {
  
  const response = await getImage("kanakeitto");
  const data = await response.json();
  const firstImage = data.results[0];
  console.log(firstImage);

  const thumbnailUrl = firstImage.thumbnail.src;
  const originalUrl = firstImage.properties.url;

  console.log(thumbnailUrl);
  console.log(originalUrl);

  const embed = new EmbedBuilder()
    .setColor(0xbc4749)
    .setTitle("Lyseo ruokalista 🎅🏻")
    .setURL("https://fi.jamix.cloud/apps/menu/?anro=96786")
    .setDescription(menu)
    .setFooter({ text: `${24 - new Date().getDate() - 1} yötä jouluun!` })
    .setImage(thumbnailUrl);
  // TODO: Make the content appear as fields (with EmbedBuilder#addFields)
  // rather than plain text

  return embed;
}
