import { SlashCommandBuilder } from "discord.js";
import type { Interaction } from "discord.js";
import { getMenuDay } from "../../priimus/priimus.js";
import { getDate, getImage } from "../../utils.js";
import { buildEmbed, Day } from "../../priimus/buttons.js";

export const data = new SlashCommandBuilder().setName('priimus').setDescription('Priimuksen ruokalista tälle päivälle.');

export async function execute(interaction: Interaction) {
  if (!interaction.isChatInputCommand()) return;

  const dateObj = getDate();
  const day = (dateObj.getDay() + 6) % 7;
  const menu = await getMenuDay(day);
  const embed = await buildEmbed(menu);

  const response = await getImage("jauhelihakeitto");
  const data = await response.json();
  const firstImage = data.results[0];
  console.log(firstImage);

  const thumbnailUrl = firstImage.thumbnail.src;
  const originalUrl = firstImage.properties.url;

  console.log(thumbnailUrl);
  console.log(originalUrl);

  embed.setImage(thumbnailUrl);

  const buttons = Day.buildButtons(dateObj);

  // const menu = await getWeek();
  // const embed = buildEmbed(menu);
  // const buttons = buildButtonsWeek();
  await interaction.reply({ embeds: [embed], components: [buttons] });
}

