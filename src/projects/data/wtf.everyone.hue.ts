import type { Project } from "../types"

const project: Project = {
    _version: 1,
    name: "hue.everyone.wtf",
    description: "Decode Philips Hue Stickers for Home Assistant",
    git: "https://github.com/tkw1536/hue.everyone.wtf",
    implementation: {
        language: "html",
        features: {
            darkmode: false,
        },
    },
    deployment: {
        domain: "hue.everyone.wtf",
        kind: "static",
        provider: "ghpages",
        tracking: false,
    },
    display: {
        tag: "technical",
        tagline: "Decode Philips Hue Stickers for Home Assistant",
    },
}

export default project
