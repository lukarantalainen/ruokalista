import type { ButtonInteraction } from "discord.js";
import { getMenuDay } from "../../priimus/priimus.js";
import { getDateFromButton, getDayFromButton } from "../../utils.js";
import { buildEmbed, Previous } from "../../priimus/buttons.js";

export const name = Previous.name;
export async function execute(interaction: ButtonInteraction) {
  let date = getDayFromButton(interaction.customId);

  const menu = await getMenuDay(date);
  const embed = buildEmbed(menu);
  const dateObj = getDateFromButton(interaction.customId);
  const buttons = Previous.updateButtons(dateObj);
  await interaction.update({
    embeds: [embed],
    components: [buttons]
  });
}
