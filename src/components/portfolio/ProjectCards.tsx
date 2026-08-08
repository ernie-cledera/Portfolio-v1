import React from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Info, Link as LinkIcon } from "lucide-react";
import { projectsData } from "@/data/portfolioData";
import { Link } from "react-router-dom";
import TiltedCard from "@/components/animations/TiltedCard"; 
import { useDarkVeil } from "@/components/layout/DarkVeilProvider"; 

const ProjectCards: React.FC = () => {
  const { isDarkVeilActive } = useDarkVeil(); 

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {projectsData.map((project) => (
        <TiltedCard key={project.id} className="h-full"> 
          <Card 
            className={`flex flex-col h-full transition-all duration-300 ease-in-out hover:shadow-lg hover:border-primary ${isDarkVeilActive ? 'border border-primary/20 backdrop-blur-md' : ''}`}
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-48 object-cover rounded-t-lg"
            />
            <CardHeader>
              <CardTitle>{project.title}</CardTitle>
              <CardDescription className="line-clamp-2">{project.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.map((tech, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center rounded-md bg-primary/10 px-2 py-1 text-xs font-medium text-primary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </CardContent>
            <CardFooter className="flex justify-end gap-2">
              {project.externalLink && (
                <Button asChild size="sm" variant="outline">
                  <a href={project.externalLink} target="_blank" rel="noopener noreferrer">
                    <LinkIcon className="h-4 w-4 mr-2" /> Visit
                  </a>
                </Button>
              )}
              {project.liveLink && (
                project.liveLink.startsWith('/') ? (
                  <Button asChild size="sm">
                    <Link to={project.liveLink}>
                      <Info className="h-4 w-4 mr-2" /> Details
                    </Link>
                  </Button>
                ) : (
                  <Button asChild size="sm">
                    <a href={project.liveLink} target="_blank" rel="noopener noreferrer">
                      <Info className="h-4 w-4 mr-2" /> Details
                    </a>
                  </Button>
                )
              )}
            </CardFooter>
          </Card>
        </TiltedCard>
      ))}
    </div>
  );
};

export default ProjectCards;