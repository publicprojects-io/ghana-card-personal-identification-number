// swift-tools-version:5.9
import PackageDescription

let package = Package(
    name: "ghana-card-personal-identification-number-with-swift",
    platforms: [.macOS(.v10_15), .iOS(.v13), .tvOS(.v13), .watchOS(.v6)],
    products: [
        .library(name: "PublicProjectsGhanaCardPersonalIdentificationNumber", targets: ["PublicProjectsGhanaCardPersonalIdentificationNumber"]),
    ],
    targets: [
        .target(name: "PublicProjectsGhanaCardPersonalIdentificationNumber", path: "implementations/swift/Sources/PublicProjectsGhanaCardPersonalIdentificationNumber"),
        .testTarget(name: "PublicProjectsGhanaCardPersonalIdentificationNumberTests", dependencies: ["PublicProjectsGhanaCardPersonalIdentificationNumber"], path: "implementations/swift/Tests/PublicProjectsGhanaCardPersonalIdentificationNumberTests"),
    ]
)
