import type { ButtonInteraction } from "discord.js";
import { getMenuDayString } from "../../lyseo/jamix.js";
import { getDateFromButton, getDayFromButton } from "../../utils.js";
import { buildEmbed, Day, Previous } from "../../lyseo/buttons.js";

export const name = Previous.name;
export async function execute(interaction: ButtonInteraction) {
  const date = getDayFromButton(interaction.customId);
  
  const menu = await getMenuDayString(date);
  const embed = buildEmbed(menu);
  const dateObj = getDateFromButton(interaction.customId);
  const buttons = Day.buildButtons(dateObj);
  await interaction.update({
    embeds: [embed],
    components: [buttons]
  });
}

