import { ButtonInteraction } from "discord.js";
import { getMenuDayString } from "../../lyseo/jamix.js";
import { getDayFromButton, getDateFromButton } from "../../utils.js";
import { buildEmbed, Day } from "../../lyseo/buttons.js";

export const name = Day.name;
export async function execute(interaction: ButtonInteraction) {
  const today = getDayFromButton(interaction.customId);

  const menu = await getMenuDayString(today);
  const embed = buildEmbed(menu);
  const dateObj = getDateFromButton(interaction.customId);
  const buttons = Day.buildButtons(dateObj);
  await interaction.update({
    embeds: [embed],
    components: [buttons]
  });
}


