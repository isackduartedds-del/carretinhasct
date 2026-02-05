import { CategoryCard } from "@/components/category-card";
import { Truck, Home, Dumbbell, Trees, ChevronDown } from "lucide-react";

const categories = [
  {
    id: "carretinhas",
    title: "Projetos de Carretinhas",
    description:
      "Projetos completos de carretinhas e reboques com medidas precisas, lista de materiais e instrucoes detalhadas.",
    icon: <Truck className="w-10 h-10" />,
    imageUrl: "https://i.imgur.com/bWBNijl.jpg",
    href: "/carretinhas",
    isExternal: false,
    isAvailable: true,
    isFeatured: true,
    projectCount: 100,
  },
  {
    id: "chales",
    title: "Projetos de Chales",
    description:
      "Plantas e projetos estruturais de chales de madeira e alvenaria, ideais para sitios e areas rurais.",
    icon: <Home className="w-10 h-10" />,
    imageUrl: "https://i.imgur.com/viVjkQF.jpeg",
    href: "#", // Link do checkout sera adicionado
    isExternal: true,
    isAvailable: false,
    isFeatured: false,
    projectCount: 100,
  },
  {
    id: "academia",
    title: "Maquinas de Academia",
    description:
      "Projetos de equipamentos de musculacao profissionais para montar sua propria academia ou vender.",
    icon: <Dumbbell className="w-10 h-10" />,
    imageUrl: "https://i.imgur.com/EGhMOVh.jpeg",
    href: "#", // Link do checkout sera adicionado
    isExternal: true,
    isAvailable: false,
    isFeatured: false,
    projectCount: 100,
  },
  {
    id: "casas-campo",
    title: "Casas de Campo",
    description:
      "Projetos arquitetonicos de casas de campo e sitios, com plantas baixas e detalhamentos estruturais.",
    icon: <Trees className="w-10 h-10" />,
    imageUrl: "https://i.imgur.com/AeJNznQ.jpeg",
    href: "#", // Link do checkout sera adicionado
    isExternal: true,
    isAvailable: false,
    isFeatured: false,
    projectCount: 100,
  },
];

export function CategoriesSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Escolha uma Categoria
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            Selecione a categoria de projetos que voce deseja acessar. 
            Novos projetos sao adicionados regularmente.
          </p>
          <div className="flex justify-center mt-6">
            <ChevronDown className="w-6 h-6 text-muted-foreground animate-bounce" />
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              title={category.title}
              description={category.description}
              icon={category.icon}
              imageUrl={category.imageUrl}
              href={category.href}
              isExternal={category.isExternal}
              isAvailable={category.isAvailable}
              isFeatured={category.isFeatured}
              projectCount={category.projectCount}
            />
          ))}
        </div>

        {/* Info text */}
        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground">
            Clique em uma categoria para ver os projetos disponiveis ou desbloquear acesso.
          </p>
        </div>
      </div>
    </section>
  );
}
