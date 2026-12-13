import { ButtonInteraction } from "discord.js";
import { getMenuDay } from "../../priimus/priimus.js";
import { getDayFromButton, getDateFromString } from "../../utils.js";
import { buildEmbed, Day } from "../../priimus/buttons.js";

export const name = Day.name;
export async function execute(interaction: ButtonInteraction) {
  const day = getDayFromButton(interaction.customId);

  const menu = await getMenuDay(day);
  const embed = await buildEmbed(menu);
  const dateObj = getDateFromString(interaction.customId);
  const buttons = Day.buildButtons(dateObj);
  await interaction.update({
    embeds: [embed],
    components: [buttons]
  });
}
