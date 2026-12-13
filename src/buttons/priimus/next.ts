import { ActionRowBuilder, ButtonStyle, type ButtonInteraction } from "discord.js";
import { getMenuDay } from "../../priimus/priimus.js";
import { buildEmbed } from "../../commands/utility/priimus.js";
import { getDateFromButton, getDayFromButton } from "../../utils.js";
import * as Previous from "../../buttons/priimus/previous.js";
import * as Week from "../../buttons/priimus/week.js";
import { Button } from "../../types/button.js";

export const name = "priimus:next";
export async function execute(interaction: ButtonInteraction) {
  const day = getDayFromButton(interaction.customId);

  const menu = await getMenuDay(day);
  const embed = buildEmbed(menu);
  const dateObj = getDateFromButton(interaction.customId);
  console.log(dateObj);
  const buttons = updateButtons(dateObj);
  await interaction.update({
    embeds: [embed],
    components: [buttons]
  });
}

export function createButton(date: Date): Button {
  return new Button(name).setLabel("Seuraava").setDate(date).setStyle(ButtonStyle.Secondary);
}

function updateButtons(date: Date): ActionRowBuilder<Button> {
  const week = Week.createButton();
  const previous = Previous.createButton(date).decrementDate();
  const next = createButton(date).incrementDate();

  const row = new ActionRowBuilder<Button>().addComponents(previous, next, week);
  return row;
}
