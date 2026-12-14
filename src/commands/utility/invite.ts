import { PermissionFlagsBits, SlashCommandBuilder } from "discord.js";
import type { Interaction } from "discord.js";
import { checkBotPermissions } from "../../utils.js";

export const data = new SlashCommandBuilder()
  .setName("invite").setDescription("Create a new invite")
  .addIntegerOption((option) => option
    .setName("duration")
    .setDescription("Time valid (use 0 for infinite)"));
export async function execute(interaction: Interaction) {
  if (!interaction.isChatInputCommand()) return;

  const duration = interaction.options.getInteger("duration");

  const client = interaction.client;

  const canInvite = await checkBotPermissions(client, interaction.guildId || "", PermissionFlagsBits.CreateInstantInvite);
  if (!canInvite) {
    interaction.reply("Bot has no permission to create an invite");
    return;
  }

  const channel = interaction.channel;
  if (!channel || channel.isDMBased() || !("createInvite" in channel)) {
    throw new Error("Invalid channel type for creating an invite.");
  }

  const invite = await channel.createInvite({
    maxAge: duration || 86400,
  })

  interaction.reply(invite.url);
  console.log(`Created an invite ${invite.url}`);
}
