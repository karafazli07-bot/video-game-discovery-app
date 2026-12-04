import React from "react";
import { Image, Heading, Text, HStack } from "@chakra-ui/react";
import { Game } from "@/hooks/useGames";
import { Card, CardBody } from "@chakra-ui/react";
import PlatformIconList from "./PlatformIconList";
import Critore from "./CriticScore";
import getCroppedImageUrl from "@/services/image-url";
import CriticScore from "./CriticScore";

interface Props {
  game: Game;
}

const GameCard = ({ game }: Props) => {
  return (
    <Card w="100%" borderRadius="10px" overflow="hidden">
      <Image src={getCroppedImageUrl(game.background_image)} />
      <CardBody>
        <Heading fontSize="2xl">{game.name}</Heading>
        <HStack justifyContent="space-between" marginY={3}>
          <PlatformIconList
            platforms={game.parent_platforms.map((p) => p.platform)}
          />
          <CriticScore score={game.metacritic} />
        </HStack>
      </CardBody>
    </Card>
  );
};

export default GameCard;
