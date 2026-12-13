import { ActionRowBuilder, ButtonInteraction, ButtonStyle } from "discord.js";
import { getMenuDay } from "../../priimus/priimus.js";
import { buildEmbed } from "../../commands/utility/priimus.js";
import { Button } from "../../types/button.js";
import { getDayFromButton, getDateFromButton } from "../../utils.js";
import * as Week from "../../buttons/priimus/week.js";
import * as Next from "../../buttons/priimus/next.js";
import * as Previous from "../../buttons/priimus/previous.js";

export const name = "priimus:show-day";
export async function execute(interaction: ButtonInteraction) {
  const day = getDayFromButton(interaction.customId);

  const menu = await getMenuDay(day);
  const embed = buildEmbed(menu);
  const dateObj = getDateFromButton(interaction.customId);
  const buttons = buildButtons(dateObj);
  await interaction.update({
    embeds: [embed],
    components: [buttons]
  });
}

function getMonday(date: Date): Date {
  let monday = new Date(date);

  const diff = (date.getDay() === 0) ? 6 : (date.getDay() - 1);
  monday.setDate(date.getDate() - diff + 7);
  return monday;
}

function getDate() {
  let date = new Date();
  const day = date.getDay();
  if (day == 0 || day == 6) {
    date = getMonday(date);
  }
  return date;
}

export function createButton(): Button {
  const date = getDate()
  return new Button(name).setLabel(date.toString()).setStyle(ButtonStyle.Primary).setDate(date);
}

export function buildButtons(date: Date): ActionRowBuilder<Button> {
  const week = Week.createButton();
  const previous = Previous.createButton(date).decrementDate();
  const next = Next.createButton(date).incrementDate();
  const row = new ActionRowBuilder<Button>().addComponents(previous, next, week);

  return row;
}
