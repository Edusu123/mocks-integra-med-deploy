import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { DataTableDemo } from "@/components/data-table-demo";
import {
  Braces,
  Calendar,
  CircleX,
  LaptopMinimalCheck,
  Loader,
  RefreshCcw,
  Sun,
  Timer,
  TriangleAlert,
} from "lucide-react";
import { Process } from "@/types";
import { formatMinutesSeconds } from "@/lib/utils";
import { data } from "./mockdata";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationPrevious,
  PaginationLink,
  PaginationEllipsis,
  PaginationNext,
} from "@/components/ui/pagination";
import Image from "next/image";
import { Button } from "@/components/ui/button";

const page = () => {
  const renderStatusSwitch = (param: Process) => {
    switch (param.status) {
      case "ended":
        return (
          <div className="flex flex-row gap-2 items-center w-28">
            <LaptopMinimalCheck className="h-4 w-4" /> Finalizado
          </div>
        );
      case "processing":
        return (
          <div className="flex flex-row gap-2 items-center w-28">
            <Loader className="h-4 w-4 animate-spin" /> Processando
          </div>
        );
      case "failed":
        return (
          <div className="flex flex-row gap-2 items-center w-28">
            <CircleX className="h-4 w-4 text-red-600" /> Erro
          </div>
        );
      case "failed-token":
        return (
          <div className="flex flex-row gap-2 items-center w-28">
            <TriangleAlert className="h-4 w-4 text-yellow-600" /> Erro Token
          </div>
        );
    }
  };

  return (
    <div className="bg-white w-full rounded-t-xl pt-10 px-10 h-full flex flex-col items-start min-h-screen">
      <div className="flex flex-row justify-between w-full">
        <h1 className="scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-balance">
          Amplimed
        </h1>

        <div className="flex flex-row items-center gap-2">
          <Button variant="outline">
            <Braces className="h-4 w-4" />
            Informar token
          </Button>

          <Button variant="default">
            <RefreshCcw className="h-4 w-4" />
            Atualizar
          </Button>

          <Button variant="ghost">
            <Sun className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="mt-10 w-full">
        <Accordion type="single" collapsible className="w-full">
          {data
            .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
            .map((process, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="border-b-4 rounded-2xl px-4">
                  <div className="flex flex-row items-center justify-between w-full ">
                    <h2 className="scroll-m-20 text-center text-xl font-extrabold tracking-tight text-balance">
                      Amplimed #{process.id.toString().padStart(2, "0")}
                    </h2>

                    <div className="flex flex-row gap-2 items-center">
                      <Calendar className="h-4 w-4" />{" "}
                      {process.createdAt.toLocaleString()}
                    </div>

                    <div className="flex flex-row gap-2 items-center w-20">
                      <Timer className="h-4 w-4" />
                      {formatMinutesSeconds(
                        process.imports.reduce(
                          (acc, curr) => acc + curr.duration,
                          0
                        )
                      )}
                    </div>

                    <div className="flex flex-row gap-2 items-center">
                      {renderStatusSwitch(process)}
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="flex flex-col gap-4 text-balance mt-2">
                  <DataTableDemo data={process.imports} />
                </AccordionContent>
              </AccordionItem>
            ))}
        </Accordion>
      </div>
      <Pagination className="mt-10 w-full">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#" />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#">1</PaginationLink>
          </PaginationItem>
          {/* <PaginationItem>
            <PaginationLink href="#" isActive>
              2
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#">3</PaginationLink>
          </PaginationItem> */}
          {/* <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem> */}
          <PaginationItem>
            <PaginationNext href="#" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
};

export default page;
