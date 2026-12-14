import { Client } from "discord.js";

export function getStringFromDate(date: Date): string {
  const year = String(date.getFullYear());
  const month = date.getMonth() + 1;
  let day = String(date.getDate());
  if (day.length == 1) {
    day = "0" + day;
  };
  const dateStr = year + month + day;
  return (dateStr || "");
}

export function getDayFromButton(customId: string): number {
  const date = getDateFromString(customId);
  return (date.getDay() + 6) % 7;
}

export function getDateFromString(customId: string): Date {
  const split: string[] = customId.split(":");
  const dateStr = split[2] || "";
  const year = dateStr.substring(0, 4);
  const month = dateStr.substring(4, 6);
  const day = dateStr.substring(6, 8);
  let date = new Date(Number(year), Number(month) - 1, Number(day));
  return new Date(Number(year), Number(month) - 1, Number(day));
}

export function getButtonId(customId: string): string {
  const split: string[] = customId.split(":");
  if (split[0] && split[1]) {
    return `${split[0]}:${split[1]}`;
  }
  return customId;
}

function getMonday(date: Date): Date {
  let monday = new Date(date);

  const diff = (date.getDay() === 0) ? 6 : (date.getDay() - 1);
  monday.setDate(date.getDate() - diff + 7);
  return monday;
}

export function getDate() {
  let date = new Date();
  const day = date.getDay();
  if (day == 0 || day == 6) {
    date = getMonday(date);
  }
  return date;
}

export async function getImage(query: string) {
  const token = process.env.BRAVE_SEARCH_TOKEN || "";
  const url = `https://api.search.brave.com/res/v1/images/search?q=${query}`;
  const response = await fetch(url, {
    method: "GET",
    headers: {
      "X-Subscription-Token": token,
    },
  });

  return response;
}

export async function checkBotPermissions(client: Client, guildId: string, permission: bigint, channelId = null) {
  const guild = await client.guilds.fetch(guildId);
  const botMember = guild.members.me || await guild.members.fetchMe();

  if (channelId) {
    const channel = await guild.channels.fetch(channelId);
    const channelPerms = channel?.permissionsFor(botMember);
    return channelPerms?.has(permission);
  } else {
    const guildPerms = botMember.permissions;
    return guildPerms?.has(permission);
  }
}
