const queens = []

const tributeChest = []

const payTribute = (tributeId, tributeDescription, queenId) => {
    const tribute = {
        id: tributeId,
        description: tributeDescription,
        queenId: queenId
    }

    tributeChest.push(tribute)

}


const createQueen = (queenId, queenName) => {
    const queenObject = {
        id: queenId,
        name: queenName
    }

    queens.push(queenObject)
}

createQueen(1, "Trinity Terry")
createQueen(2, "Lita Ford")
createQueen(3, "Stevie Nicks")
createQueen(4, "Joan Jett")

const hailTheQueen = (nameString) => {
    return `Hail Her Majesty, ${nameString}.`  // This function returns a string
}

for (const queen of queens) {
    const hailMessage = hailTheQueen(queen.name)
    console.log(hailMessage)

}

payTribute(1, "Ton of wheat", 1)
payTribute(2, "1,000 Guitars", 2)
payTribute(3, "15 Grammys", 3)
payTribute(4, "Golden Crown", 4)
payTribute(5, "A White Winged Dove", 3)

